import os
from pathlib import Path

from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


def _default_sqlalchemy_database_uri(app: Flask) -> str:
    db_path = Path(app.instance_path) / "employee_management.sqlite3"
    db_path.parent.mkdir(parents=True, exist_ok=True)
    return f"sqlite:///{db_path.resolve().as_posix()}"


def create_app():
    app = Flask(__name__)

    # ⭐ SESSION CONFIG (VERY IMPORTANT)
    app.config["SECRET_KEY"] = "supersecretkey"
    app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
    app.config["SESSION_COOKIE_SECURE"] = False
    app.config["SESSION_COOKIE_HTTPONLY"] = True

    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    database_uri = (
        os.getenv("SQLALCHEMY_DATABASE_URI")
        or os.getenv("DATABASE_URL")
        or _default_sqlalchemy_database_uri(app)
    )
    app.config["SQLALCHEMY_DATABASE_URI"] = \
        "mysql+pymysql://root:123456@localhost/employee_managment"

    # ⭐ CORS CONFIG (REAL FIX)
    CORS(
        app,
        supports_credentials=True,
        origins=["http://localhost:5173"]
    )

    db.init_app(app)

    # ⭐ Import Blueprints
    from app.routes.auth import auth_db
    from app.routes.auth import task_db
    from app.routes.auth import employee_db
    from app.routes.auth import add_db

    # ⭐ Register Blueprints
    app.register_blueprint(auth_db)
    app.register_blueprint(task_db)
    app.register_blueprint(employee_db)
    app.register_blueprint(add_db)

    with app.app_context():
        db.create_all()

    return app