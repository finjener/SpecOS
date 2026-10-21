# {{PROJECT_NAME}} — Living Architecture Schema (`00-architecture-schema.md`)

> **System Code:** `{{PROJECT_CODE_NAME}}` · **Topology:** `{{TOPOLOGY_MODE}}` · **Budget Policy:** [`modularity-and-file-budgets.md`](../rules/03-owner-preferences-and-invariants/modularity-and-file-budgets.md)  
> **Sync Mandate:** Update this schema in the **exact same turn** whenever a module, package, or directory is added, split, moved, or retired.

---

## 1. High-Level Layer & Dependency Flow

```mermaid
graph TD
    {{SYSTEM_TOPOLOGY_MERMAID}}
```

---

## 2. Canonical Directory Tree & Module Boundaries

```text
{{SOURCE_ROOT}}/
├── {{SHARED_ROOT}}/            # Single source of truth (@shared) — zero upward imports
├── ...                         # Application surfaces & domain feature trees (<= 12 files/dir)
└── scripts/                    # Active gates & CLI entrypoints (standalone tools in scripts/tools/)
```

---

## 3. Modularity Ratchet Snapshot

| Metric | Baseline | Current | Gate Command |
|---|---:|---:|---|
| Oversized source files | 0 | 0 | `node tools/verify-specos.mjs verify-modularity` |
| Dense directories (>12 files) | 0 | 0 | `node tools/verify-specos.mjs verify-modularity` |
| Forbidden shared copies | 0 | 0 | `node tools/verify-specos.mjs verify-modularity` |

---

## 4. Schema Change Log (Append-Only)

| Date | Structural Change | Affected Modules / Paths |
|---|---|---|
| Initial | Scaffolded canonical modular schema under `{{PROJECT_CODE_NAME}}` | `{{SOURCE_ROOT}}/` |
