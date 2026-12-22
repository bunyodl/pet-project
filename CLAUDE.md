# CLAUDE.md

Greyball Mobile: iOS and Android app (events, fighters, organizations, predictions, profiles). React Native (Expo) over the Greyball REST API (`greyball-api`, owned by the backend team), built to the owner's redesign (`docs/redesign.md`), not as a copy of greyball.com.

## Rules you never break

- Never assume. Unclear or conflicting after a lookup: report it, finish what does not depend on it.
- Calls go only to the dev API; the prod API is the contract (`docs/api-contract.md`).
- Tests only for key core features (`docs/guardrails.md`).
- Comments only from Ultron's keep-list, code first (`docs/comments.md`).
- One agent per task, only the task's owned paths; never add a dependency, skip a hook or weaken a test (`docs/guardrails.md`, `docs/commands.md`).
- Every core feature sits behind its feature flag (`docs/feature-flags.md`).
- Config files (biome.json, tsconfig, jest, babel/metro) stay small: generic rules and folder patterns, never per-file lists; fix the code instead. Spec allow-lists only shrink.
- Never wait with `sleep` or a polling loop: run long commands in the foreground with a timeout, or in the background and wait for the completion notice.

## Commands that matter

Run `npx pnpm@12.21.0 <cmd>` when `pnpm -v` is not 12.21.0.

- `pnpm verify`: Biome, types and Jest; before every commit.
- `pnpm check`: the one-command local check, same gates as CI.
- `pnpm test:timezone`: Jest in four time zones; for date code.
- `pnpm smoke`: native modules, web export, every route in Chrome.
- `pnpm format`: Biome with `--write`.

## Docs

- `docs/commands.md`: stack, every command, what done means, CI.
- `docs/architecture.md`: layers, import rules, key files, how code is written.
- `docs/api-contract.md`: the contract, auth clients, offline data, fixtures.
- `docs/environment.md`: app variants and `EXPO_PUBLIC_*` settings.
- `docs/feature-flags.md`: the registry, adding a feature, the mock layer.
- `docs/effects-and-timers.md`: effect, timer and memo rules.
- `docs/comments.md`: the comment keep-list.
- `docs/guardrails.md`: parallel work, shared files, scope, tests, commits, secrets.
- `docs/redesign.md`: the design spec and its rules.
- `CODING_STANDARDS.md`: review judgement calls. `.claude/skills/`: workflows, `styling` for classes.
