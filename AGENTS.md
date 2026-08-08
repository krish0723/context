# Locus

Context-switching mobile app for people in tech. Expo React Native frontend + Next.js API backend, following the same repository approach as Space.

## Tech Stack
- **Mobile**: Expo SDK 54, React Native 0.81, React 19.1, TypeScript 5.9
- **Web/API**: Next.js 16, React 19.2, TypeScript 5
- **Styling**: NativeWind 4 + Tailwind CSS 3 (mobile), Tailwind CSS 4 (web)
- **Database**: Supabase PostgreSQL
- **Agents**: LangGraph / agent loops (planned)
- **Package manager**: npm (no monorepo tooling — each app has its own lockfile)

## Repository Structure
- `apps/mobile/` — Expo React Native mobile app (primary product surface)
- `apps/web/` — Next.js backend API and landing page
- `supabase/` — Migrations and seed data
- `docs/` — Feature docs (`features/`), ADRs (`adr/`), agent skill config (`agents/`)
- `.cursor/settings.json` — Project-scoped Cursor plugins (Thermos for PR review)
- `.cursor/skills/<name>/project-config.md` — Locus-specific values for shared skills

**Do not add `.cursor/rules/`.** Keep norms in **AGENTS.md**, **`.cursor/skills/**`**, **`.cursor/settings.json`**, and Matt Pocock skills under `.agents/skills/` / agent skill dirs.

## Skills harness

- **Matt Pocock suite**: installed via `npx skills add mattpocock/skills`. Run `/setup-matt-pocock-skills` once (already bootstrapped for Linear). Use `/wayfinder` for large product planning.
- **Space-style shipping**: when present on the machine, prefer `implement-feature` / `plan-feature` from `~/.cursor/skills/` with Locus `project-config.md` in this repo.
- **Thermos**: enable via `.cursor/settings.json` for major PR review.

## Agent skills

### Issue tracker

Linear (Alcyon team, Locus project). See `docs/agents/issue-tracker.md`.

### Triage labels

Canonical triage roles mapped to Alcyon labels. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout (`CONTEXT.md` + `docs/adr/`). See `docs/agents/domain.md`.

## Conventions
- PascalCase for React components (`HomeScreen.tsx`)
- camelCase for utilities (`theme.ts`, `api.ts`)
- Screens: `[Feature]Screen.tsx`; Stacks: `[Feature]Stack.tsx`
- Named exports for components; default export only for `App.tsx`
- NativeWind `className` for styling; inline `style` only for safe-area / shadows / blur
- No barrel/index files; TypeScript strict mode in both apps

## Agent artifacts and Git (mandatory)

Skills config, AGENTS.md, plans, and product/engineering docs are **tracked source**. Commit them with the change that motivated the update.

| Path | Policy |
|------|--------|
| `**/AGENTS.md` | Commit with related change |
| `.cursor/settings.json` | Commit plugin toggles |
| `.cursor/skills/**/project-config.md` | Commit when harness values change |
| `docs/features/**`, `docs/adr/**`, `docs/agents/**` | Commit when produced/updated |
| `.cursor/plans/*.plan.md` | Commit when created or materially updated |

## Worktree Awareness

Prefer isolated worktrees for feature branches. Do not leave long-lived untracked trees on `main`.
