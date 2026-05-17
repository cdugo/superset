"""Nightly ETL worker: runs jobs, renders templated summaries for ops."""

from celery import Celery
from jinja2 import Environment, select_autoescape

app = Celery("etl-worker", broker="redis://localhost:6379/0")

_env = Environment(autoescape=select_autoescape(["html"]))

_SUMMARY_TMPL = _env.from_string(
    "Job {{ name }} wrote {{ rows_written }} rows in {{ seconds }}s."
)


@app.task
def run_transform(name: str, params: dict) -> dict:
    """Execute a single named transform. Stubbed for the fixture."""
    return {"name": name, "params": params, "rows_written": 0}


def render_summary(name: str, rows_written: int, seconds: float) -> str:
    """Render an ops-channel summary line for a completed job."""
    return _SUMMARY_TMPL.render(name=name, rows_written=rows_written, seconds=seconds)
