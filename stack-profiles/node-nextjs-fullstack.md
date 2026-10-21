# Stack Profile: Node.js + Next.js Full-Stack

**Profile ID:** `node-nextjs-fullstack`  
**Use When:** Project uses Next.js App Router (SSR/RSC) with TypeScript and shared packages.

---

## Mandatory Runtime & Boundary Shields
1. **Server/Client Boundary Guard:** Mark server-only secrets, DB clients, and auth helpers with `import 'server-only'`; never import server modules from `'use client'` components.
2. **Thin Route Segments:** Keep `app/**/page.tsx` and `route.ts` thin (`≤ 150L`), delegating UI to `features/<domain>/` and mutations to validated server actions/services.
3. **Shared Core (`packages/shared` or `shared/`):** Keep validation schemas (e.g., Zod) and pure domain types in `shared/` with zero imports from `app/`.
4. **Cache & Revalidation Explicitness:** Document every `revalidatePath` / `revalidateTag` call in `rules/contracts/cache-invalidation-matrix.md`.
5. **Build & Type Verification:** Run `tsc --noEmit` and `next build` after every shared or route-segment change.
