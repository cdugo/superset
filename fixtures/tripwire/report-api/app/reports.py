"""Report endpoints. Parses signed report-spec URLs from upstream."""

from flask import Blueprint, jsonify, request
from werkzeug.urls import url_decode

bp = Blueprint("reports", __name__, url_prefix="/reports")


@bp.get("/parse")
def parse_spec():
    """Decode a query-string-encoded report spec passed via ?spec=..."""
    raw = request.args.get("spec", "")
    parsed = url_decode(raw)
    return jsonify(dict(parsed.lists()))


@bp.get("/health")
def health():
    return jsonify({"ok": True})
