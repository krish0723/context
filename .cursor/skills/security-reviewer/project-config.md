---
tracker: linear
team: Alcyon
project: Locus
---

# Security reviewer — Locus defaults

- Never commit secrets, PATs, or service-role keys.
- Keep integration tokens server-side in `apps/web` only.
- Mobile may use publishable Supabase anon keys via `EXPO_PUBLIC_*` only.
