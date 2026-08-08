---
base_branch: main
branch_prefix: feature/
issue_id_examples: ["ALC-42", "#45"]
auto_push: true
auto_test: true
---

# Project Configuration — implement-feature

## Git

- **pr_base**: `main`
- **branch_format**: `feature/<ALC-number>-<slug>`

## Automation

- **auto_push**: `true`
- **auto_test**: `true`

## Implementation (TDD)

- Prefer Matt `/tdd` for testable work during implementation.
- Do not use Matt `/implement` as a competing top-level shipping orchestrator when Space-style `implement-feature` is available.

## CI Fallback Parity

- Mobile: `npm ci && npx tsc --noEmit && npm test -- --coverage`
- Web: `npm ci && npx tsc --noEmit && npm run lint && npm test -- --coverage && npm run build`

## Apps

| App | Path | Test Command | Typecheck | Lint | Dev Server |
|-----|------|-------------|-----------|------|------------|
| mobile | `apps/mobile` | `npm test -- --coverage` | `npx tsc --noEmit` | `npx expo lint` | `npx expo start --web --port 8081` |
| web | `apps/web` | `npm test` | `npx tsc --noEmit` | `npm run lint` | `npm run dev` |

## Tracker

- **tracker**: Linear (via Linear MCP)
- **team**: Alcyon (key: `ALC`)
- **project**: Locus (ID: `542ac5a2-a77a-4e1e-b8c7-f31c60e66429`)

## Dev Server

- **port_mobile**: 8081
- **port_web**: 3000
