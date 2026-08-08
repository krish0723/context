# Locus App

Repo: https://github.com/krish0723/context

Mobile app that helps people in tech manage context switching — an agent layer over Slack, GitHub, Jira, Email, and Notion.

## Project Structure
- `apps/mobile` — Expo React Native application (frontend)
- `apps/web` — Next.js application (API + landing)
- `supabase` — Database migrations
- `docs` — Features, ADRs, agent skill configuration

## Setup

### Prerequisites
- Node.js 22+
- Expo Go (for device testing)
- Supabase project (when wiring auth/data)

### Mobile (`apps/mobile`)
```bash
cd apps/mobile
npm install
cp .env.example .env   # fill values when available
npx expo start
```

### Web (`apps/web`)
```bash
cd apps/web
npm install
cp .env.example .env.local
npm run dev
```

API health check: `GET http://localhost:3000/api/health`

## Tracker
- Linear project: [Locus](https://linear.app/alcyon/project/locus-804fcb52449c)
- Bootstrap issue: [ALC-317](https://linear.app/alcyon/issue/ALC-317/bootstrap-locus-monorepo-space-approach-matt-pocock-skills)

## Agent workflow
Matt Pocock skills are installed. After clone, use `/wayfinder` to chart the product map.
