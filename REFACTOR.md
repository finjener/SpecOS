# REFACTOR.md — Zero-Breakage Modularization & Refactoring Protocol
*(Decomposing Monoliths, Extracting `@shared`, and Ratcheting Modularity Without Behavior Drift)*

Use this protocol when decomposing oversized files, eliminating cross-surface duplicates, or reorganizing dense directories. Unlike greenfield construction (`09-dependency-sequencer.md`), refactoring changes structure while keeping **100% behavioral, export, and runtime parity**.

---

## 1. Invocation Syntax

```text
Execute SpecOS/REFACTOR.md to modularize [TARGET MODULE / MONOLITH] with zero behavioral change, full gate rewiring, and baseline ratcheting.
```

---

## 2. The 7-Step Zero-Breakage Refactoring Protocol

1. **Step 1 — Baseline & Parity Lock:**
   * Run `node tools/verify-specos.mjs verify-modularity --init-baseline` (if no baseline exists yet).
   * Capture reference signatures before editing: public exports, backend method signatures, compiled CSS/bundle hashes, or snapshot outputs.
2. **Step 2 — Single-Source Extraction (`@shared`):**
   * Eliminate cross-surface duplicates first (`shared/` + alias).
   * Register retired duplicate directories in `specos.config.json` (`forbiddenCopies`) and rebuild **every** consuming surface to preserve build freshness.
3. **Step 3 — Thin Shim & 100% Export Parity:**
   * Move implementation into `features/<domain>/` or `classes/local/<domain>/` (`≤ 350L` per file, `≤ 12` files per dir).
   * Leave the original route/entrypoint as a thin shim (`≤ 150L`) preserving **all** `default` and named exports (`missing = []`).
4. **Step 4 — Language & Runtime Shields:**
   * **Frontend / CSS:** Verify `0` new circular imports, verify relative `url(...)` depths in split CSS partials, and verify every manifest/public asset exists in built output.
   * **Backend / Legacy Runtimes:** Verify every extracted method declares required globals/context, keep constants on classes (not traits), use fully-qualified root classes in namespaces, and add explicit `require_once` / eager-load guards where non-atomic deploys could hit a stale classmap cache.
5. **Step 5 — Gate & Hook Re-Wiring (Zero Silent Greens):**
   * Update every static gate that previously read the monolith to scan the full new directory tree (`readTreeSources` from `tools/lib/fs-utils.mjs`).
   * Update `scripts/run-related-gates.sh`, `pre-commit` hooks, and moved script relative root depths (`dirname(__DIR__, N)`).
   * Verify `node tools/verify-specos.mjs verify-gates-wired` reports `0` unmatched patterns.
6. **Step 6 — Multi-Pass Adversarial Verification:**
   * Pass 1: Static lint, typecheck, build freshness, and `verify-specos.mjs all`.
   * Pass 2: Export/signature parity, circular imports, and manifest asset integrity.
   * Pass 3: Real runtime / container tests — including **cold-cache / pre-purge** simulation where applicable.
7. **Step 7 — Ratchet Down & Atomic Living Sync:**
   * Run `node tools/verify-specos.mjs verify-modularity --ratchet` to lock in the lower baseline.
   * Update `maps/00-architecture-schema.md`, affected `maps/` slices, `sibling-pairs-matrix.md`, `.agents/skills/`, and `docs/handoff/WHERE_WE_LEFT_OFF.md` in the **exact same turn**.
   * Grep `.agents/skills/` and `maps/` for any retired/moved filenames to guarantee zero stale pointers, and surface any zero-consumer orphan files for owner deletion approval in the same turn.
