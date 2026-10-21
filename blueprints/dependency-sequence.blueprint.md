# Rule: Dependency Sequencing & Construction Order

**Category:** `00-scope-tiers`  
**Priority:** Critical (Bottom-Up Construction Standard)

---

## 1. Mandatory 7-Step Construction Sequence (Test-Inoculated)

```mermaid
graph TD
    S1["1. Data Layer (DB Migration, Model Schema, Indexes)"] --> S2["2. Backend Contract (API Endpoint & Input Validation)"]
    S2 --> S3["3. Contract & API Tests (200 / 400 / 403 Assertions)"]
    S3 --> S4["4. Client API Bridge (Types & Fetchers)"]
    S4 --> S5["5. Primary UI (Modular Feature, Loading/Error States)"]
    S5 --> S6["6. Sibling Persona Surfaces (Companion Views & Maps)"]
    S6 --> S7["7. Smoke Run & Parity Verification (verify-specos.mjs + Tests)"]
```

* Binding client UI components to database state before migrations, backend endpoints, and contract tests are implemented and verified is STRICTLY PROHIBITED.
* For zero-behavior-change modularization of existing code, use `REFACTOR.md` instead of this greenfield build order.
