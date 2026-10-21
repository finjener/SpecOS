# Stack Profile: TypeScript + React + Vite (Multi-Surface SPA / Landing)

**Profile ID:** `ts-react-vite`  
**Use When:** Project uses React + TypeScript + Vite (single or multi-surface with `@shared`).

---

## Mandatory Runtime & Build Shields
1. **Single-Source `@shared` Alias:** Configure both `tsconfig.json` (`paths`) and `vite.config.ts` (`resolve.alias`) to resolve `@shared/*` directly to `shared/*`. Never copy-sync shared files into app directories.
2. **Thin Route Shims (`≤ 150L`):** Keep `src/views/*.tsx` as 1–6 line re-exports pointing to `src/features/<domain>/`; preserve 100% of `default` and named exports.
3. **Chunk & Lazy Discipline:** Split heavy domain modules (charts, editors, simulators, games) with `React.lazy` + `<Suspense>` so the main entry bundle stays lean.
4. **Lossless CSS `@import` Manifests:** Split large stylesheets (`> 400L`) into ordered partials; audit every relative `url(...)` path after moving CSS into subdirectories.
5. **Manifest & Build Freshness:** Verify every entry in `.vite/manifest.json` exists on disk, verify shared static assets exist in *all* surface build outputs, and enforce `output mtime >= newest(src, shared)`.
6. **Zero New Circular Imports:** Audit `features/` and `shared/` for `A → B → A` cycles after every split.

## Mandatory UI/UX & Stateful Resilience Shields
1. **Sticky Chrome Breathing Room:** Top-level `<main>` views below a sticky navbar must enforce `padding-top` (`16–24px`) and `padding-bottom` (`32–48px`) so cards never sit flush against sticky headers or footer borders.
2. **Optical Pill Centering & Grid Stretch Guard:** Uppercase pills (`border-radius: 999px`) must not rely on rigid fixed `height` alone (font descender metrics push caps upward); use `inline-flex; line-height: 1;` with `@supports (text-box-trim: trim-both) { text-box-trim: trim-both; text-box-edge: cap alphabetic; }` and `justify-items: start` inside CSS grids.
3. **Stale Sub-Filter & Empty/Single-Card Resilience:** Derived active sub-filters must auto-reset to `"all"` when a parent filter empties the current selection; `0`-item sections must hide empty toolbars/shells; lone cards inside multi-column grids must switch to a balanced `.is-single` layout.
4. **Zero Internal Tech Jargon in User Copy:** Never leak backend, CMS, ORM, or vendor names into end-user UI strings.
