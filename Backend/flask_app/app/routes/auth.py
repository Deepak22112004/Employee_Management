
from flask import Blueprint ,request,jsonify,session
from app.model.model import Admin
from app.model.model import Employee
from app.model.model import Task
from app.model.model import EmployeeTaskCount
from app import db
from sqlalchemy import case, func


def _task_counts_for_employee_ids(employee_ids):
    if not employee_ids:
        return {}

    rows = (
        db.session.query(
            Task.employees_id.label("employee_id"),
            func.sum(case((Task.active.is_(True), 1), else_=0)).label("active"),
            func.sum(case((Task.newTask.is_(True), 1), else_=0)).label("newTask"),
            func.sum(case((Task.completed.is_(True), 1), else_=0)).label("completed"),
            func.sum(case((Task.failed.is_(True), 1), else_=0)).label("failed"),
        )
        .filter(Task.employees_id.in_(employee_ids))
        .group_by(Task.employees_id)
        .all()
    )

    counts_by_id = {}
    for row in rows:
        counts_by_id[row.employee_id] = {
            "active": int(row.active or 0),
            "newTask": int(row.newTask or 0),
            "completed": int(row.completed or 0),
            "failed": int(row.failed or 0),
        }

    return counts_by_id

def _default_task_counts():
    return {"active": 0, "newTask": 0, "completed": 0, "failed": 0}


def _persist_task_counts(employee_id, counts):
    row = db.session.get(EmployeeTaskCount, employee_id)
    if not row:
        row = EmployeeTaskCount(employee_id=employee_id)
        db.session.add(row)

    row.active = int(counts.get("active") or 0)
    row.newTask = int(counts.get("newTask") or 0)
    row.completed = int(counts.get("completed") or 0)
    row.failed = int(counts.get("failed") or 0)


def _recompute_and_persist_task_counts(employee_id):
    counts = _task_counts_for_employee_ids([employee_id]).get(employee_id) or _default_task_counts()
    _persist_task_counts(employee_id, counts)
    return counts

auth_db = Blueprint("auth",__name__)
@auth_db.route("/login",methods=["POST","GET"])
def login():
    data = request.json or {}
    email = (data.get("email") or data.get("username") or "").strip()
    password = data.get("password") or ""

    if not email or not password:
       return jsonify({"success": False, "message": "Email and password are required"}), 400

    email_lower = email.lower()
    # Step 1: find user (Admin first, then Employee)
    user = (
        Admin.query.filter(func.lower(Admin.email) == email_lower).first()
        or Employee.query.filter(func.lower(Employee.email) == email_lower).first()
    )

# Step 2: check if user exists
    if not user:
       return jsonify({"success": False, "message": "User not found", "error": "User not found"}), 404

# Step 3: check password
    if user.password != password:
       return jsonify({"success": False, "message": "Invalid credentials", "error": "Invalid credentials"}), 401

# Step 4: detect role dynamically
    role = "admin" if isinstance(user, Admin) else "employee"

# Step 5: store session
    session["user"] = {
    "id": user.id,
    "firstname": getattr(user, "firstname", ""),
    "email": user.email,
    "role": role
}

    return jsonify({"success": True, "role": role, "data": session["user"]})


@auth_db.route("/me", methods=["GET"])
def me():
    user = session.get("user")
    if not user:
        return jsonify({"success": False, "message": "not logged in"}), 401

    return jsonify({"success": True, "role": user.get("role"), "data": user})


@auth_db.route("/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"success": True, "message": "Logged out"})

@auth_db.route("/api/register", methods=["POST"])
def register_employee():
    data = request.json or {}
    email = (data.get("username") or data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    first_name = (data.get("first_name") or data.get("firstname") or "").strip()

    if not email or not password or not first_name:
        return jsonify({"message": "Missing required fields"}), 400

    if Employee.query.filter(func.lower(Employee.email) == email).first():
        return jsonify({"message": "Employee already exists"}), 409

    employee = Employee(
        firstname=first_name,
        email=email,
        password=password
    )
    db.session.add(employee)
    db.session.flush()
    db.session.add(EmployeeTaskCount(employee_id=employee.id))
    db.session.commit()

    return jsonify({"message": "Employee created successfully"}), 201

task_db=Blueprint("task",__name__)
@task_db.route("/tasks" ,methods=["POST","GET"])
def get_taks():
    if "user" not in session:
        return jsonify({"error": "not logged in"}), 401

    if request.method == "POST":
        actor = session.get("user") or {}
        if actor.get("role") != "admin":
            return jsonify({"message": "Only admin can assign tasks"}), 403

        data = request.json or {}
        employees_id = data.get("employees_id") or data.get("employee_id")

        if not employees_id:
            employee_email = (data.get("employee_email") or data.get("email") or "").strip()
            employee_firstname = (
                data.get("employee_firstname")
                or data.get("firstname")
                or data.get("first_name")
                or ""
            ).strip()

            employee = None
            if employee_email:
                employee = Employee.query.filter_by(email=employee_email).first()
            elif employee_firstname:
                employee = Employee.query.filter_by(firstname=employee_firstname).first()

            if not employee:
                return (
                    jsonify({"message": "employees_id (or employee_email/firstname) is required"}),
                    400,
                )

            employees_id = employee.id

        title = (data.get("title") or "").strip()
        description = (data.get("description") or data.get("discription") or "").strip()
        date = (data.get("date") or "").strip()
        category = (data.get("category") or "").strip()

        if not title or not description or not date or not category:
            return jsonify({"message": "title, description, date, category are required"}), 400

        task = Task(
            title=title,
            discription=description,
            date=date,
            category=category,
            active=False,
            newTask=True,
            completed=False,
            failed=False,
            employees_id=int(employees_id),
        )
        db.session.add(task)
        db.session.flush()
        _recompute_and_persist_task_counts(task.employees_id)
        db.session.commit()

        return (
            jsonify(
                {
                    "success": True,
                    "message": "Task assigned successfully",
                    "task": {
                        "id": task.id,
                        "title": task.title,
                        "description": task.discription,
                        "date": task.date,
                        "category": task.category,
                        "active": task.active,
                        "newTask": task.newTask,
                        "completed": task.completed,
                        "failed": task.failed,
                        "employees_id": task.employees_id,
                    },
                }
            ),
            201,
        )

    user_id = session["user"]["id"]

    task = Task.query.filter_by(employees_id=user_id).all()

    result = []
    for t in task:
        result.append({
            "id": t.id,
            "title": t.title,
            "description": t.discription,
            "discription": t.discription,
            "date": t.date,
            "category": t.category,
            "active": t.active,
            "newTask": t.newTask,
            "completed": t.completed,
            "failed": t.failed
        })

    return jsonify(result)

@task_db.route("/tasks/<int:task_id>/status", methods=["PATCH"])
def update_task_status(task_id):
    if "user" not in session:
        return jsonify({"error": "not logged in"}), 401

    data = request.json or {}
    raw_status = (data.get("status") or "").strip().lower()

    status_map = {
        "newtask": "newTask",
        "new_task": "newTask",
        "active": "active",
        "completed": "completed",
        "complete": "completed",
        "failed": "failed",
        "fail": "failed",
    }
    status = status_map.get(raw_status)
    if not status:
        return jsonify({"message": "Invalid status"}), 400

    task = Task.query.get(task_id)
    if not task:
        return jsonify({"message": "Task not found"}), 404

    actor = session.get("user") or {}
    if actor.get("role") != "admin" and task.employees_id != actor.get("id"):
        return jsonify({"message": "Forbidden"}), 403

    task.active = status == "active"
    task.newTask = status == "newTask"
    task.completed = status == "completed"
    task.failed = status == "failed"
    _recompute_and_persist_task_counts(task.employees_id)
    db.session.commit()

    return jsonify({"success": True, "message": "Task updated"})

employee_db=Blueprint("employee",__name__)
@employee_db.route("/employee",methods=["POST","GET"])
def employee():
    if "user" not in session:
        return jsonify({"error": "not logged in"}), 401

    employees = Employee.query.all()
    employee_ids = [e.id for e in employees]
    counts_by_id = _task_counts_for_employee_ids(employee_ids)

    result =[]
    for e in employees:
        counts = counts_by_id.get(e.id) or {"active": 0, "newTask": 0, "completed": 0, "failed": 0}
        _persist_task_counts(e.id, counts)
        result.append({
            "id":e.id,
            "firstname":e.firstname,
            "email":e.email,
            "taskNumber": counts,
            "active": counts["active"],
            "newTask": counts["newTask"],
            "completed": counts["completed"],
            "failed": counts["failed"],
        })
    db.session.commit()
    return jsonify(result)
    
add_db=Blueprint("add",__name__)
@add_db.route("/add",methods=["POST","GET"])
def add_employee():
    data = request.json or {}
    firstname = (data.get("firstname") or data.get("first_name") or data.get("firstName") or "").strip()
    email = (data.get("email") or data.get("username") or "").strip().lower()
    password = data.get("password") or ""

    if not firstname or not email or not password:
        return jsonify({"message": "firstname, email, password are required"}), 400

    extisting = Employee.query.filter(func.lower(Employee.email) == email).first()
    if extisting:
        return jsonify({"message": "Email already exists"}), 409

    new_employee = Employee(
        firstname=firstname,
        email=email,
        password=password,
    )
    db.session.add(new_employee)
    db.session.flush()
    db.session.add(EmployeeTaskCount(employee_id=new_employee.id))
    db.session.commit()
    return jsonify({"success": True, "message": "Employee added successfully"}), 201








    
    
            
   
        


    
