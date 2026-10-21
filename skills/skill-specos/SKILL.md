---
name: specos
description: SpecOS — Architecture Scaffolding & Rules Engine. Scaffolds and maintains modular maps, contracts, and repository rules from an architecture specification.
---

# SpecOS Skill

Use this skill when the user provides an architecture specification, plan, or PRD to bootstrap project rules, modular architecture maps, interface contracts, and static verification tools (`<project>_specos`, e.g. `ex_specos`).

## When to Trigger
* **Project Initialization:** User requests to scaffold `ex_specos` or provides an architecture specification (with optional `--assume-defaults` flag).
* **Delta Update:** User provides specification revisions and requests to update existing maps and contracts (`RE-TRIGGER.md`).
* **Reverse Sync (Drift Reconciliation):** User requests to reconcile maps and contracts with recent code changes or pull requests (`REVERSE-SYNC.md`).
* **Modularization / Refactoring:** User requests to split monoliths, extract `@shared`, or ratchet modularity budgets (`REFACTOR.md`).
* **Feature Pruning / Retirement:** User requests to deprecate or remove a feature, endpoint, or obsolete map slice (`DEPRECATE.md`).
* **Architecture Verification:** User requests to verify system integrity, link validity, or sibling parity (`tools/verify-specos.mjs`).

## Execution Workflow

### 1. Environment & Codebase Detection
* Inspect project root: Determine if the repository is empty (Greenfield) or contains existing code (Brownfield).
* If Brownfield, inspect the existing directory structure without modifying source files.

### 2. Architecture Synthesis (Pipelines 00 – 17)
Execute synthesis sequentially (using 3-Stage Checkpointed mode via `13-multi-stage-orchestrator.md` for large specifications):
1. **01-plan-deconstructor:** Extract 9 dimensions including personas, tiers, state machines, AuthZ/IDOR, cache/async, **code modularity, `@shared`, and stack profile** (`stack-profiles/*.md`).
2. **01b-plan-completeness-gate:** Apply Strict Criticality Filter (max 1–3 RFI questions for irreversible Tier 3 forks only; `--assume-defaults` logs to `gaps/assumptions-ledger.md`).
3. **02-sibling-matrix-deriver:** Derive cross-component and cross-persona dependency matrix (`sibling-pairs-matrix.md`).
4. **03-modular-map-scaffolder & 16-code-modularity:** Scaffold `maps/00-architecture-schema.md`, modular `maps/` slices (`≤ 4 KB`), `modularity-and-file-budgets.md`, and `specos.config.json` (`in-repo` or `--twin-container`).
5. **04-contracts-and-recipes & 17-project-skills:** Scaffold `rules/contracts/`, `rules/recipes/` (incl. `add-new-modular-feature.md`), `docs/decisions/DECISION-JOURNAL.md`, and 3 core `.agents/skills/` skills.
6. **00-blueprint-synthesizer:** Bind all placeholders in the user's specification language.
7. **05, 07, 09, 10, 14 Guardrails:** Install `AGENTS.md` (`≤ 20 KB`), rolling `WHERE_WE_LEFT_OFF.md` (`≤ 4 KB`), `tools/verify-specos.mjs` + `tools/lib/`, and Git pre-commit hook.

### 3. Static Verification (Pipeline 12 & tools/verify-specos.mjs)
* Run `node tools/verify-specos.mjs all`: verifies links (`AGENTS.md`/`maps/`/`rules/`/skills), context budgets, zero unresolved placeholders, assumptions ledger, real sibling matrix parity, code modularity ratchet, related-gate wiring, and repository hygiene.
* Emit the initialization report and inform the user that `<project>_specos` is initialized and ready for feature implementation under `CUTOVER.md`.
