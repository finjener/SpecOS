# Rule: Code Modularity, File Budgets & Shared Core

**Category:** `03-owner-preferences-and-invariants`  
**Canonical Schema:** [`maps/00-architecture-schema.md`](../../maps/00-architecture-schema.md)  
**Gate:** `node tools/verify-specos.mjs verify-modularity`

---

## 1. File & Directory Size Budgets

| File / Module Role | Soft Limit | Hard Limit (FAIL) | Split Strategy |
|---|---:|---:|---|
| Thin Route / Entry Shim | 80L | **150L** | Delegate to `features/<domain>/` via 1–6L re-export shim |
| UI Component / TS Service / Backend Class | 220L | **350L** | Split into cohesive `components/`, `hooks/`, `helpers/`, or domain sub-services |
| Stylesheet (`*.css`, `*.scss`) | 250L | **400L** | `@import` manifest + ordered lossless partials (verify relative `url()`) |
| Static Data / Content Module | 400L | **750L** | Partition by unit, domain, or group |
| Folder Density (direct files) | 8 | **12 files** | Branch into cohesive subfolders |

---

## 2. Dependency & Anti-Overengineering Rules

1. **Unidirectional Shared Core:** `{{SHARED_ROOT}}/` (`@shared`) MUST NEVER import from application surfaces.
2. **Barrel Entrypoints (`index.ts`):** Cross-domain imports go through `features/<domain>/index.ts`, never deep internal files.
3. **Zero Circular Imports:** Never introduce `A → B → A` cycles.
4. **Rule of 3 (Pragmatic DRY):** Do not wrap 40-line logic in 4 files; extract abstractions only for 2+ real reuses or complexity exceeding soft limits.
5. **Anti-Silent-Green Gates:** Whenever a monolith is split into a thin shim + feature tree, update static verification scripts to read the full directory tree (`readTreeSources`).
6. **Ratchet Discipline:** Never raise `modularity-baseline.json` limits; run `--ratchet` after every split.
