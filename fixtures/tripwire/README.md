# Tripwire demo fixtures

Four service-shaped manifests used as Tripwire's watched surface in the demo. They are
authored, not borrowed from Superset itself, so detection stays bounded and legible.

| Manifest | Ecosystem | Role |
|---|---|---|
| `web-dashboard/` | npm (React/TypeScript SPA) | Easy direct bump |
| `api-gateway/` | npm (Node/Express API) | No clean fix + transitive |
| `etl-worker/` | PyPI (Celery worker) | Direct bump, critical severity |
| `report-api/` | PyPI (Flask service) | Breakage repair |

The branch carries two commits:

1. **Clean state** — every manifest on OSV-clean versions. Tripwire cycle 1 against
   this state returns zero findings.
2. **Dependency rollback** — pins the vulnerable versions used by the demo. Tripwire
   cycle 2 detects every finding against live OSV.

The branch `tripwire/demo` exists only to host these fixtures; nothing in Superset's
real tree depends on them.
