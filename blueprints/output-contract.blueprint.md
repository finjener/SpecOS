# Rule: Architecture Verification & Compliance Ledger

**Category:** `05-quality-gates-and-verification`  
**Priority:** Mandatory Verification Checklist

---

## 1. Objective

Enforce deterministic, evidence-backed verification across map scanning, companion siblings, living maps, contracts, owner decisions, handoff state, and repository hygiene prior to declaring any task complete.

---

## 2. Canonical 7-Row Compliance Ledger

Every code or architecture task response MUST conclude with this exact 7-row table:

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

---

## 3. Compliance Table Rules

1. **Status Indicators:**
   * `[OK]`: Step completed and verified against deterministic static/runtime checks.
   * `[N/A]`: Not applicable to this specific change set (state why briefly).
   * `[FAIL]`: Verification failed; task cannot be delivered until resolved.
2. **Concrete Proof Invariant:**  
   The rightmost column MUST cite exact file paths or command summaries. Generic words like `"done"` or `"ok"` are strict rule violations (performative compliance).
