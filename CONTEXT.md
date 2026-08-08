# Locus — Agent Context

Locus helps people in tech manage context switching. It uses agent graphs
(LangGraph / agent loops) as a layer over Slack, GitHub, Jira, Email, and Notion
so priorities stay clear across jobs and projects.

## Product intent

- **Primary surface**: mobile (`apps/mobile`) — Expo React Native
- **API / landing**: web (`apps/web`) — Next.js App Router
- **Data**: Supabase PostgreSQL (same pattern as Space)
- **Planning**: Matt Pocock skills (`/wayfinder`, `/tdd`, etc.) + Linear (Alcyon)

## Glossary (starter)

| Term | Meaning |
|------|---------|
| Context | A bounded work identity (job, project, client) with its own tools and priorities |
| Switch | Moving attention from one context to another; Locus should make switches cheaper and safer |
| Agent layer | Graph/loop orchestration that reads and acts across integrated tools |
| Frontier | Open, unblocked Wayfinder decision tickets ready to claim |

## Out of scope (for now)

- Shipping production integrations on day one
- Replacing Slack/Jira/Notion UIs wholesale
