# Web App

Next.js 16 (App Router) API backend and landing page.

## File Structure
- `app/layout.tsx` — Root layout
- `app/page.tsx` — Landing
- `app/api/health/route.ts` — Health check
- `lib/` — Server utilities (Supabase client TBD)
- `types/` — Shared DB/API types
- `__tests__/` — Jest tests

## Patterns
- Route handlers under `app/api/**/route.ts`
- Keep secrets server-side only (`SUPABASE_SERVICE_ROLE_KEY`, integration tokens)
