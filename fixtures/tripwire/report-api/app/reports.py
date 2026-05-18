"""Report endpoints. Parses signed report-spec URLs from upstream."""

from urllib.parse import parse_qs

from flask import Blueprint, jsonify, request, Response

bp = Blueprint("reports", __name__, url_prefix="/reports")


@bp.get("/parse")
def parse_spec() -> Response:
    """Decode a query-string-encoded report spec passed via ?spec=..."""
    raw = request.args.get("spec", "")
    parsed = parse_qs(raw, keep_blank_values=True)
    return jsonify(parsed)


@bp.get("/health")
def health() -> Response:
    return jsonify({"ok": True})
