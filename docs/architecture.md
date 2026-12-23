# Architecture: Feature-Sliced Design

Layers, top to bottom. A layer imports only from layers below it (Biome `noRestrictedImports` and the `architecture-*.spec.ts` files enforce it).

```
app/                   routes only: thin files rendering one view; (site)/ (account)/ (settings)/ (full)/ (auth)/ (onboarding)/ dev/
src/app-shell/         providers/ (one file per provider), error/
src/views/<screen>/    index.tsx wires; ui/ (screen parts, skeleton); model/ if state
src/widgets/<name>/    index.ts public API; ui/ model/ lib/; a grouping folder holds slices, each with its own index.ts
src/features/<verb-noun>/  index.ts; api/ model/ ui/ lib/ config/ types/
src/entities/<noun>/   index.ts; api/ (+ api/contracts/) model/ (query-keys.ts, hooks/, state) ui/ lib/ config/ types/
src/shared/            api/ config/ hooks/ lib/ schemas/ types/ ui/ (kit) assets/; no index files
src/tests/             unit/ (specs, architecture-*.spec.ts) helpers/ fixtures/ mocks/ live/
```

## Import and layout rules

- **Never create `src/app/`**: expo-router takes it as the route root and the real `app/` routes vanish. Providers live in `src/app-shell/` (`@/app-shell/...`). `@/` means `./src/`.
- Route groups pick the frame: `(site)` has the tab bar; `(account)` is signed-in only (`AccountSessionGate`); `(settings)` holds the settings screens a guest can open; `(full)` is full screen (search, share, Wrapped, recap, unlock); `(auth)` and `(onboarding)` are their flows. Each group's flag gates are in `src/shared/config/route-gates/` (onboarding keeps its own in its layout).
- Imports go downward only. No same-layer cross-slice import: a view never imports a view, an entity never imports an entity. A relative import never leaves its slice.
- Other slices are reached only through the root `index.ts` (`@/entities/event`), and `index.ts` exports only what another slice imports.
- `shared` has no `index` files (`@/shared/lib/class-names/cn`) and imports nothing above it. It holds only what two or more slices use; code used by one slice lives in it.
- Slice segments are exactly `api model ui lib config types`; hooks only in `model/hooks/`; `lib/` is pure. Naming and size limits: `CODING_STANDARDS.md` (Slice layout and naming). Comments: `docs/comments.md`.
- The tree below slice level is not listed here: read the folders, and the specs `architecture-layout`, `architecture-imports` and `architecture-size` in `src/tests/unit/` for what is allowed.

## Key files

- `src/shared/api/api-client.ts` and `src/shared/api/generated/`: the signed-out client and the generated types.
- `src/shared/config/env.ts`: the validated environment (`docs/environment.md`).
- `src/shared/lib/session/`: cookie handling and `authClient`.
- `src/shared/api/authenticated-api-client.ts`: the signed-in client.
- `src/shared/api/query-client.ts` and `src/shared/lib/offline/`: query defaults and the offline cache.
- `src/shared/lib/open-link.ts`: opens every external link.
- `src/tests/mocks/mock-api.ts`: the fixture-backed API double for specs.
- `src/global.css`: the design tokens (`styling` skill).
- `src/app-shell/providers/index.tsx`: the provider stack.

## Writing code

- **Format**: Biome with 4 spaces, single quotes, semicolons, 100 columns, LF. Biome formats code only, never Markdown or JSON. Fix every lint error and warning before a commit.
- **TypeScript**: `unknown` over `any`; types used across slices go in `shared/types/`. A lookup may be undefined (`noUncheckedIndexedAccess`): handle it, never assert it away.
- **Components**: one job and one component per file (kit families excepted). Use the kit in `src/shared/ui` by file (`@/shared/ui/button`). Only kit tasks add components or variants; a missing one is reported, never written locally.
- `cn()` merges classes. Repeated JSX maps become card or item components in `entities/<noun>/ui/`.
- **Styling**: Uniwind with the tokens in `src/global.css`; no hard-coded colours. Phone width only: base classes, no `md:` and up. A missing token is reported. Details: `styling` skill.
- **Native**: respect safe areas; API item lists use `FlashList` (a short fixed list may map); images use `expo-image`; every list screen has pull-to-refresh; inputs stay usable with the keyboard open; touch targets are 44 pt through `hitSlop`, not through the visible size.
- **Loading**: skeletons matching the real size for screen content; spinners only for secondary loading.
- **Effects, timers, memo**: `docs/effects-and-timers.md`. **Feature flags**: `docs/feature-flags.md`.
- **Library docs**: read the context7 MCP or the package in `node_modules` before answering from memory; this stack is newer than any training data.
