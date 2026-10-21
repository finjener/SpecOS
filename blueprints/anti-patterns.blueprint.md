# Rule: Universal Anti-Patterns Catalog (Prohibited Habits)

**Category:** `05-quality-gates-and-verification`  
**Priority:** Critical (Preventing 18 Common AI & Refactoring Pitfalls)

---

## The 18 Universal Development Anti-Patterns

1. **Single-Silo Tunneling:** Modifying only the specific file named by the user while ignoring companion views and models in the Sibling Matrix.
2. **Privilege Leaks & AuthZ Asymmetry:** Leaving an action, button, or endpoint active for a restricted, pending, or unmapped intermediate role — OR trapping already-authenticated users behind guest-only access-code gates.
3. **Deferred Documentation:** Committing code changes without updating corresponding architecture maps, schema, and interface contracts in the same change set.
4. **Reverse-Order Construction:** Building client UI views before the database migration and backend API contracts have been coded and verified.
5. **Environment Contamination:** Hardcoding live production secrets or leaking local mock logic into production release builds.
6. **Infrastructure Disruption (Version Bump Disaster):** Arbitrarily bumping core engine versions or applying raw DDL that violates deployment environment constraints.
7. **Silent Error Swallowing:** Catching errors with empty `catch {}` blocks or failing to log exceptions, masking underlying bugs.
8. **Dirty Working Tree:** Leaving untracked debug artifacts, temporary bundles, or AI meta-files inside a pure source repository.
9. **Phantom Documentation:** Documenting features, routes, or endpoints that do not actually exist in the codebase.
10. **Unchecked Assumptions (Context Guessing):** Guessing project structure, conventions, or state instead of inspecting `AGENTS.md`, `maps/00-architecture-schema.md`, and `docs/handoff/WHERE_WE_LEFT_OFF.md`.
11. **Thin-Shim Bloat & Cross-Surface Copy Drift:** Adding new business logic into a 1–6 line route shim (`views/*.tsx`) or copy-pasting `shared/` files into app surfaces instead of importing `@shared`.
12. **Silent-Green Static Gates After Splitting:** Refactoring a monolith into `features/<domain>/` while leaving static gates reading only the 1-line shim (passing vacuously without checking real code). Always use `readTreeSources()`.
13. **Scope / Global / Context Loss During Extraction:** Splitting procedural files into class methods while dropping required `global` declarations, namespace root prefixes (`\Throwable`), or placing constants inside language traits where host classes own them.
14. **Stale Classmap / Autoloader Crash in Non-Atomic Deploys:** Relying solely on a cached framework autoloader for newly added traits/submodules when production deploys upload files before cache purge; add explicit `require_once` / eager-load guards.
15. **Stale Git Hooks & Relative Root Depth After Moving Scripts:** Moving utility scripts into `scripts/tools/<category>/` without updating `pre-commit` hook paths and relative root depths (`dirname(__DIR__, N)`).
16. **Hardcoded Prose Counters & Unbounded Handoff Growth:** Scattering brittle hardcoded gate/service counts across prose or letting `WHERE_WE_LEFT_OFF.md` grow past `4 KB` without rotating older entries to `HANDOFF-ARCHIVE.md`.
17. **Orphan Accumulation & Gate-Paused Drift:** Letting dead zero-consumer files pile up during rapid iteration or exceeding directory density (`≤ 12` files) / baseline line budgets whenever automated gates are temporarily paused.
18. **Stale Skill & Map Pointers After Retirement:** Deleting or moving components without grepping `.agents/skills/` and `maps/` to remove broken references to retired filenames.
