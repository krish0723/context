# Apps

Two independent apps with no shared code or monorepo tooling.
Each has its own `node_modules`, `package.json`, and `package-lock.json`.

## Contents
- `mobile/` — Expo React Native app (primary product); all user-facing UI
- `web/` — Next.js 16 app; API routes and landing page

## Relationships
- Mobile calls web API routes (base URL via env)
- Both apps will share one Supabase project (via environment variables)

## Shared Patterns
- TypeScript strict mode in both apps
- Tailwind CSS for styling (v3 via NativeWind in mobile, v4 in web)
