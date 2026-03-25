from app import db
class Admin(db.Model):
    __tablename__="admin"
    id =db.Column(db.Integer,primary_key=True)
    firstname =db.Column(db.String(100) , nullable=False)
    email =db.Column(db.String(200), unique=True , nullable=False)
    password =db.Column(db.String(100),nullable =False)

class Employee(db.Model):
    __tablename__="employee"
    id = db.Column(db.Integer , primary_key=True)
    firstname=db.Column(db.String(100),nullable=False)
    email=db.Column(db.String(100),nullable=False)
    password = db.Column(db.String(100),nullable=False)

    
    task=db.relationship("Task",backref="employees",lazy=True)

class Task(db.Model):
    __tablename__="tasks" 
    id= db.Column(db.Integer,primary_key=True)
    title=db.Column(db.String(200),nullable=False)
    discription=db.Column(db.Text,nullable=False)
    date=db.Column(db.String(100),nullable=False)
    category=db.Column(db.String(100),nullable=False)

    active=db.Column(db.Boolean,default=False)
    newTask=db.Column(db.Boolean,default=False)
    completed=db.Column(db.Boolean,default=False)
    failed=db.Column(db.Boolean,default=False)

    employees_id=db.Column(db.Integer,db.ForeignKey("employee.id"),nullable=False)





class EmployeeTaskCount(db.Model):
    __tablename__ = "employee_task_counts"
    employee_id = db.Column(db.Integer, db.ForeignKey("employee.id"), primary_key=True)
    active = db.Column(db.Integer, nullable=False, default=0)
    newTask = db.Column(db.Integer, nullable=False, default=0)
    completed = db.Column(db.Integer, nullable=False, default=0)
    failed = db.Column(db.Integer, nullable=False, default=0)
