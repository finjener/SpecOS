# Pipeline 16: Code Modularity & Shared Core Engine
*(Fractal Code Budgets, `@shared` Single Source, and Ratchet Enforcement)*

**Directory:** `SpecOS/core-engine/16-code-modularity-and-shared-core.md`  
**Input:** 9-Dimensional plan summary from `01-plan-deconstructor.md` + `specos.config.json`  
**Output:** `maps/00-architecture-schema.md`, `rules/03-owner-preferences-and-invariants/modularity-and-file-budgets.md`, `rules/recipes/add-new-modular-feature.md`, and `modularity-baseline.json` (Brownfield)

---

## 1. Why Modular Maps Alone Are Not Enough

Modularizing documentation (`maps/*.md`) while leaving application code as 3,000-line monoliths still breaks AI-assisted development: giant files exhaust context windows, cause accidental regressions during edits, and invite copy-paste drift across surfaces.

This engine enforces **code-level fractal modularity** alongside map modularity:

| File Role | Soft Limit | Hard Limit (Gate FAIL) | Split Strategy |
|---|---:|---:|---|
| Thin Route / Entry Shim (`views/*.tsx`, `pages/*.tsx`) | 80L | **150L** | Move state & UI to `features/<domain>/`; leave a 1–6L re-export shim. |
| UI Component / TS Logic / Backend Domain Class | 220L | **350L** | Split into cohesive `components/`, `hooks/`, `helpers/`, or domain sub-services/traits. |
| Stylesheet (`*.css`, `*.scss`) | 250L | **400L** | Convert entry into an `@import` manifest + ordered lossless partials. |
| Static Content / Data File (`data/*.ts`) | 400L | **750L** | Partition by unit, chapter, or entity group. |
| Directory Density (direct files in 1 folder) | 8 | **12 files** | Branch into domain subfolders (e.g., `scripts/tools/{seed,setup,ops,media}/`). |

---

## 2. Shared Core (`@shared`) & Unidirectional Dependency Law

When a project has 2+ surfaces (e.g., Public Landing + Portal SPA + Theme, or Web + Mobile + Admin):
1. **Single Canonical Source:** Place shared domain logic, design tokens, and shared UI primitives in `shared/` (imported via alias such as `@shared/*`).
2. **Zero Generated Copies:** Register legacy duplicate directories in `specos.config.json` (`forbiddenCopies`) so `verify-modularity` fails immediately if duplicates reappear.
3. **Unidirectional Flow:** `shared/` MUST NEVER import from application surfaces (`web-spa`, `web-landing`, `mobile`, etc.).
4. **Build Freshness:** Whenever `shared/` changes, all consuming surfaces must be rebuilt so compiled outputs stay newer than shared sources.

---

## 3. Pragmatic Anti-Overengineering (Rule of 3)

* **DO:** Extract shared code used by 2+ surfaces; split files exceeding soft/hard limits along real responsibility boundaries; use barrel `index.ts` entrypoints.
* **DO NOT:** Create single-use `Wrapper`/`Manager`/`Factory` layers; never split a clean 40-line component into 4 files just to mimic a template.

---

## 4. Brownfield Ratchet Policy

On existing codebases, run `node tools/verify-specos.mjs verify-modularity --init-baseline`.
* All **new** files and directories must pass Hard Limits on Day 1.
* Existing oversized files are locked in `modularity-baseline.json` (cannot grow by even 1 line).
* After refactoring a legacy file under the limit, run `--ratchet` to lower the baseline permanently.
