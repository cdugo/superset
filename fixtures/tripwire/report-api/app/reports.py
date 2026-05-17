"""Report endpoints. Parses signed report-spec URLs from upstream."""

from urllib.parse import parse_qs

from flask import Blueprint, jsonify, request

bp = Blueprint("reports", __name__, url_prefix="/reports")


@bp.get("/parse")
def parse_spec():
    """Decode a query-string-encoded report spec passed via ?spec=..."""
    raw = request.args.get("spec", "")
    parsed = parse_qs(raw)
    return jsonify({k: v for k, v in parsed.items()})


@bp.get("/health")
def health():
    return jsonify({"ok": True})
