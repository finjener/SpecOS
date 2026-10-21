# Rule: 3-Tier Quality Gate Selection

**Category:** `05-quality-gates-and-verification`  
**Total Active Gates:** <!-- specos:gate-count -->{{TOTAL_GATES}}<!-- /specos:gate-count --> *(single source: `scripts/run-all-gates.sh`)*

---

## 1. The 3 Verification Tiers

| Tier | Command | Target Speed | When to Run |
|---|---|---|---|
| **TINY (Default)** | `./scripts/run-related-gates.sh` | `< 1 min` | Automatically after every code/doc change (build, typecheck, static contracts, `verify-specos.mjs`). |
| **RELATED** | `./scripts/run-related-gates.sh --related` | `2–10 min` | On request or pre-deploy for 1st-degree sibling/integration coverage. |
| **FULL (Owner-Only)** | `OWNER_RUN=1 ./scripts/run-all-gates.sh` | Full suite | Release sign-off or explicit owner command (never auto-triggered by AI agents on routine edits). |

---

## 2. Anti-Silent-Green Rules

1. **Tree-Aware Static Gates:** When a monolith is split into a thin shim + `features/<domain>/`, static gates MUST use `readTreeSources()` so they inspect the entire tree rather than a 1-line shim.
2. **Pattern Wiring Parity:** Whenever a gate label changes in `run-all-gates.sh`, update `run-related-gates.sh` and verify `node tools/verify-specos.mjs verify-gates-wired` (`0` unmatched patterns).
3. **No Per-Category Hardcoded Counters:** Never hardcode per-category pass counts (`89/89`) in prose; derive totals from the runner.
