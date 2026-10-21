# Recipe: Adding a Modular Feature or Splitting a Monolith

**Directory:** `rules/recipes/add-new-modular-feature.md`  
**Objective:** Step-by-step pattern for AI assistants and engineers to add new features or decompose oversized files with zero regressions.

---

## 6-Step Canonical Workflow

1. **Choose the Right Layer:**
   * Multi-surface shared code → `{{SHARED_ROOT}}/` (never duplicate across surfaces).
   * New UI feature/page → `features/<domain>/` (`components/`, `hooks/`, `helpers/`, `index.ts`); keep route entry as a thin shim (`≤150L`).
   * New backend domain logic → dedicated domain service (`≤350L`); keep HTTP/RPC entrypoint thin (`≤250L`).
   * Standalone one-off/seed/ops script → `scripts/tools/<category>/` (keep root `scripts/` for active gates & main CLIs).
2. **Respect Hard Budgets & Dependency Direction:**
   * Keep every new file within hard limits (`≤350L` logic/UI, `≤400L` CSS, `≤750L` data, `≤12` files/dir).
   * Zero upward imports from `{{SHARED_ROOT}}/`; zero new circular imports.
3. **Preserve 100% Export & Runtime Parity:**
   * When splitting an existing file, preserve all `default` and named exports on the shim.
   * Apply stack-specific runtime shields (see `stack-profiles/{{STACK_PROFILE}}.md` — e.g., superglobals, eager `require_once` for stale-cache deploy windows, CSS relative `url()` depths).
4. **Re-Wire Static Gates & Hooks (Zero Silent Greens):**
   * Update any static gate that scanned the old single file to scan the full directory tree (`readTreeSources`).
   * Update `related-gates` path patterns and verify `verify-gates-wired` reports `0` unmatched patterns.
5. **Verify & Ratchet:**
   ```bash
   node tools/verify-specos.mjs verify-modularity --ratchet
   node tools/verify-specos.mjs all
   ```
6. **Atomic Living Sync:**
   * Update `maps/00-architecture-schema.md`, affected `maps/` slices, `sibling-pairs-matrix.md`, and `docs/handoff/WHERE_WE_LEFT_OFF.md` in the same turn.
