---
name: {{SKILL_NAME}}
description: {{SKILL_DESCRIPTION}}
---

# {{PROJECT_NAME}} — {{SKILL_TITLE}}

## When to Use
* {{SKILL_TRIGGER_CONDITIONS}}

## Mandatory First Step
1. Inspect `maps/00-architecture-schema.md` and the relevant `maps/` slice.
2. Check `rules/02-impact-analysis-and-parity/sibling-pairs-matrix.md`.

## Procedure
{{SKILL_PROCEDURE_STEPS}}

## Verification
```bash
node tools/verify-specos.mjs all
```
