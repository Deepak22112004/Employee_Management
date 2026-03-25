import sys
from pathlib import Path


def main() -> int:
    flask_app_root = Path(__file__).resolve().parent
    sys.path.insert(0, str(flask_app_root))

    from app import create_app
    from app.model.model import Admin, Employee

    app = create_app()
    print("SQLALCHEMY_DATABASE_URI:", app.config.get("SQLALCHEMY_DATABASE_URI"))

    with app.app_context():
        admins = Admin.query.all()
        employees = Employee.query.all()

        print("Admins:", [(a.id, a.email) for a in admins])
        print("Employees:", [(e.id, e.email) for e in employees])

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
