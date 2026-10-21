# Pipeline 17: Project Skills Scaffolder
*(Lazy-Loaded Procedural Memory Engine — Pillar 4 of Context Architecture)*

**Directory:** `SpecOS/core-engine/17-project-skills-scaffolder.md`  
**Input:** 9-Dimensional plan summary + `blueprints/project-skill.blueprint.md`  
**Output:** Lean, project-specific `.agents/skills/<prefix>-*/SKILL.md` skills

---

## 1. Why Project Skills Matter

`AGENTS.md` is auto-injected on every prompt and MUST stay `≤ 20 KB`. Putting detailed step-by-step workflows (gate selection, doc fan-out, modular feature splits, repetitive domain factories) inside `AGENTS.md` bloats context and triggers IDE truncation.

Instead, `SpecOS` scaffolds **lazy-loaded project skills** under `.agents/skills/` (or `docsRoot/.agents/skills/` in `twin-container` mode) that cost **0 tokens** until triggered.

---

## 2. Core Project Skills to Scaffold (3 Standard + Optional Factory)

| Skill Name | When Triggered | Responsibility |
|---|---|---|
| `<prefix>-related-gates` | After any code/doc change | Enforces 3-tier gates (`TINY` default → `--related` → owner-only `FULL`), `verify-gates-wired`, and anti-silent-green rules. |
| `<prefix>-docs-and-decisions` | When updating maps, schemas, or owner decisions | Enforces `00-architecture-schema.md`, `DECISION-JOURNAL.md` (`DEC-YYYY-MM-DD-NN`), rolling `WHERE_WE_LEFT_OFF.md` (`≤ 4 KB`), and `verify-links`. |
| `<prefix>-modular-feature` | When adding features or splitting monoliths | Enforces `modularity-and-file-budgets.md`, `@shared` single source, thin shims, `readTreeSources`, and `--ratchet`. |
| `<prefix>-<domain>-factory` *(Optional)* | Only when the spec has a repetitive domain (e.g., multi-unit courses, multi-connector integrations, multi-report templates) | Encodes the exact canonical anatomy and verification gate for that repetitive asset type. |
