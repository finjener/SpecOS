# Pipeline 12: Autonomous System Integrity Verifier
*(Deterministic Multi-Layer Health & Modularity Verification Engine)*

**Directory:** `SpecOS/core-engine/12-system-integrity-verifier.md`  
**Objective:** Execute an autonomous self-test via `node tools/verify-specos.mjs all` immediately after `<project>_specos` is scaffolded, re-triggered, or refactored.

---

## 1. 8-Check Deterministic Verification Pipeline

1. **`verify-links`:** Strips fenced code blocks and verifies zero broken relative markdown links across `AGENTS.md`, `maps/`, `rules/`, and `.agents/skills/`.
2. **`verify-budgets`:** Enforces `AGENTS.md ≤ 20 KB` (IDE auto-injection ceiling), `WHERE_WE_LEFT_OFF.md ≤ 4 KB` (rolling handoff cap), `maps/**/*.md ≤ 4 KB` (`00-architecture-schema.md` & `maps/README.md ≤ 16 KB`).
3. **`verify-placeholders`:** Asserts zero lingering `{{UPPER_SNAKE}}` template variables across all materialized `.md` files.
4. **`verify-assumptions`:** Asserts zero `[UNCONFIRMED_BLOCKER]` / `[ACTION_REQUIRED]` entries in `gaps/assumptions-ledger.md`.
5. **`verify-siblings [--strict]`:** Parses `sibling-pairs-matrix.md` and checks staged git files against companion dependencies (`SPECOS_TIER=1` skips cosmetic edits; `--strict` blocks commits).
6. **`verify-modularity [--ratchet | --init-baseline]`:** Enforces file line budgets, folder density (`≤12`), unidirectional `@shared` imports, forbidden copy absence, and brownfield ratchet protection.
7. **`verify-gates-wired`:** Verifies every pattern in `run-related-gates.sh` matches at least one active gate label in `run-all-gates.sh` (`0` unmatched).
8. **`verify-hygiene`:** In `twin-container` mode, guarantees zero AI meta-files or temp junk leaked into `sourceRoot`.
