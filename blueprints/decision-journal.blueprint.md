# {{PROJECT_NAME}} — Architecture & Owner Decision Journal

> **Directory:** `docs/decisions/DECISION-JOURNAL.md`  
> **Policy:** Append-only immutable record of owner and architectural decisions (`DEC-YYYY-MM-DD-NN`). Never rewrite or silently delete past decisions — supersede them with a new ID and mark the old row `⛔ Superseded by DEC-...`.

---

## 1. Decision Index (Newest First)

| ID | Date | Decision Summary | Status | Evidence / Affected Rules |
|---|---|---|---|---|
| `DEC-{{INITIAL_DATE}}-01` | `{{INITIAL_DATE}}` | Adopted `{{PROJECT_CODE_NAME}}` (`{{TOPOLOGY_MODE}}`) with code modularity budgets | ✅ Active | `AGENTS.md`, `specos.config.json` |

---

## 2. Decision Details

### `DEC-{{INITIAL_DATE}}-01` — Initial Architecture & Modularity Standard
* **Context:** Establish durable architectural invariants and modularity guardrails for AI-assisted development.
* **Decision:** Enforce `{{PROJECT_CODE_NAME}}` with `verify-specos.mjs`, living maps, and file/directory budgets.
* **Consequences / Rollback:** All new modules comply with `modularity-and-file-budgets.md`; permanent constraints are mirrored into `AGENTS.md` and `rules/03-owner-preferences-and-invariants/`.
