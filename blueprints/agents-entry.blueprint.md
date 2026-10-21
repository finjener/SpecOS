# {{PROJECT_CODE_NAME}} — Universal Agent Directives & Project Rules

> **System Code:** `{{PROJECT_CODE_NAME}}` · **Topology:** `{{TOPOLOGY_MODE}}` · **Activation:** **100% ACTIVE ON EVERY PROMPT.**  
> **4-Pillar Context:** `AGENTS.md` (≤20 KB Constitution) · [`maps/00-architecture-schema.md`](maps/00-architecture-schema.md) + [`maps/README.md`](maps/README.md) (Spatial Memory) · [`rules/README.md`](rules/README.md) + [`docs/decisions/DECISION-JOURNAL.md`](docs/decisions/DECISION-JOURNAL.md) (Normative Memory) · `.agents/skills/` (Lazy Procedural Skills).

---

## 1. Project Context & Architecture

{{PROJECT_DESCRIPTION_AND_TIERS}}

---

## 2. Execution Protocol (4 Phases)

1. **Pre-Implementation Map Scan:** Before editing code, inspect [`maps/00-architecture-schema.md`](maps/00-architecture-schema.md), the relevant `maps/` slice, and [`rules/02-impact-analysis-and-parity/sibling-pairs-matrix.md`](rules/02-impact-analysis-and-parity/sibling-pairs-matrix.md).
2. **Cross-Role & Sibling Parity:** Never make isolated single-silo edits. Update all companion persona views, APIs, and contracts in lockstep.
3. **Atomic Living Sync:** Update `maps/00-architecture-schema.md` (on structural changes), affected `maps/` slices, `docs/decisions/DECISION-JOURNAL.md` (on owner decisions), and `docs/handoff/WHERE_WE_LEFT_OFF.md` (top-of-file rolling delta, ≤4 KB) in the **same turn**.
4. **Evidence-Backed Delivery:** Conclude every task with the 7-row Compliance Ledger citing concrete file paths and verification output.

---

## 3. Hard Architectural Invariants & Modularity

{{PROJECT_OWNER_INVARIANTS}}

* **Code Modularity & Ratchet:** Adhere to [`rules/03-owner-preferences-and-invariants/modularity-and-file-budgets.md`](rules/03-owner-preferences-and-invariants/modularity-and-file-budgets.md) (thin route shims ≤150L, modules ≤350L, CSS ≤400L, data ≤750L, ≤12 files/dir; enforced by `node tools/verify-specos.mjs verify-modularity`).
* **Single Source (`{{SHARED_ROOT}}/`):** Shared multi-surface code lives strictly in `{{SHARED_ROOT}}/` with unidirectional imports (zero generated copies).
* **Constitution Size Ceiling:** Keep this `AGENTS.md` strictly `≤ 20 KB` so IDE auto-injection never truncates rules; move detailed workflows into `.agents/skills/`.

---

## 4. Scope Tiers & Quality Gates

* **Tier 1 (Cosmetic):** Local typo/CSS tweak → single file + fast lint (`SPECOS_TIER=1`).
* **Tier 2 (Component/Feature):** New modal/form/endpoint → sibling scan + matching `maps/` slice + TINY/related gates.
* **Tier 3 (Core/Platform):** Schema, AuthZ, modularity refactor, shared core → full parity + verification gates + decision journal + handoff.
* **Gate-Paused / Rapid-Iteration Self-Check:** Even when automated gate suites are paused, every turn must still verify: touched directories stay `≤ 12` direct files, baselined files show `0` line growth, zero-consumer orphan files are surfaced for owner deletion approval in the same turn, and `maps/00-architecture-schema.md` stays synced.

{{PROJECT_VERIFICATION_COMMANDS}}

---

## 5. Mandatory Verification & Compliance Ledger

```markdown
### Architecture & Verification Compliance Ledger
| Audit Item | Status | Inspected / Synchronized Files |
|---|:---:|---|
| Pre-Implementation Map Scan | [OK] / [N/A] | `maps/00-architecture-schema.md`, `maps/...` |
| Sibling Files & Role Parity | [OK] / [N/A] | Role A: `...`, Role B: `...` |
| Architecture Schema & Maps | [OK] / [N/A] | `maps/...` |
| Contracts & Decision Journal | [OK] / [N/A] | `rules/contracts/...`, `docs/decisions/DECISION-JOURNAL.md` |
| Handoff State | [OK] / [N/A] | `docs/handoff/WHERE_WE_LEFT_OFF.md` |
| Verification Gates | [OK] | {{PROJECT_QUALITY_GATE_SUMMARY}} |
| Working Tree & Repo Hygiene | [OK] | `verify-specos.mjs` clean |
```
