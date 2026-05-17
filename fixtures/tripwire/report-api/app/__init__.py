"""report-api — Flask service that renders weekly business reports."""

from flask import Flask

from .reports import bp as reports_bp


def create_app() -> Flask:
    app = Flask(__name__)
    app.register_blueprint(reports_bp)
    return app
