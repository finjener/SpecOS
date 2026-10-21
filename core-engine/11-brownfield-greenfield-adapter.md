# Pipeline 11: The Greenfield & Brownfield Dual Adapter
*(Dual Adaptation Engine for Fresh and Existing Repositories)*

**Directory:** `SpecOS/core-engine/11-brownfield-greenfield-adapter.md`  
**Objective:** Ensure `SpecOS` operates flawlessly both in brand new empty directories (Day-0 Greenfield) and in large legacy repositories with 50,000+ existing lines of code (Brownfield Retrofit).

---

## 1. Automatic Project State Detection

When triggered, the AI inspects the working directory before scaffolding:

```mermaid
graph TD
    Trigger["SpecOS Triggered"] --> CheckDir{"Is directory empty or has code?"}
    
    CheckDir -- "Empty / Day-0" --> ModeGreen["Greenfield Mode: Clean scaffolding of ex_specos"]
    CheckDir -- "Existing Codebase" --> ModeBrown["Brownfield Mode: Scan existing code, align with plan, populate gaps/"]
```

### Mode A: Greenfield (Brand New Project — Day-0)
* No existing application code present.
* `maps/` is generated entirely from the planned architecture.
* `contracts/` is seeded from the planned data models.

### Mode B: Brownfield (Existing Project — Retrofit)
* Substantial existing code already exists.
* The AI scans the existing directory tree (`find`, `ls`) and reconciles existing files against the plan.
* Existing files not in the plan are logged under `gaps/unmapped-existing-code.md`.
* The modular `maps/` atlas is wrapped over existing code without deleting or corrupting any source files.
* Run `node tools/verify-specos.mjs verify-modularity --init-baseline` to lock existing oversized files into `modularity-baseline.json` (ratchet-only: new files must obey hard limits, legacy files cannot grow).

---

## 2. Workspace Topology Detection (`in-repo` vs. `twin-container`)

During Pass 0, determine the repository layout and write it to `specos.config.json`:

| Topology | Directory Layout | When to Use |
|---|---|---|
| **Topology A: `in-repo` (Default)** | `<repo>/AGENTS.md`, `<repo>/maps/`, `<repo>/rules/`, `<repo>/src/` | Small teams, open-source repos, zero-friction onboarding. |
| **Topology B: `twin-container` (`--twin-container`)** | `<proj>_ws/` (outer archive) → `<proj>_p/` (`AGENTS.md`, `maps/`, `rules/`, `docs/`, `hooks/`, `.agents/` — **outside Git**) → `<proj>_p/<repo>/` (pure source git root, `core.hooksPath=../hooks`) | Production / private codebases where AI plans, prompts, and maps must never pollute git history or production deploys. |

* In `twin-container` mode, `node tools/verify-specos.mjs verify-hygiene` enforces that zero AI/LLM meta-files leak into `sourceRoot`.
