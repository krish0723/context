# Issue Tracker

Issues for Locus live in **Linear**.

- **Workspace / team**: Alcyon (`ALC`)
- **Project**: [Locus](https://linear.app/alcyon/project/locus-804fcb52449c) (ID `542ac5a2-a77a-4e1e-b8c7-f31c60e66429`)
- **Tooling**: Linear MCP (`save_issue`, `list_issues`, `get_issue`, …). Prefer MCP over inventing GitHub Issues for product work.

## When a skill says "publish to the issue tracker"

1. Create or update a Linear issue on team **Alcyon**.
2. Attach project **Locus** when the work belongs to this product.
3. Apply triage / wayfinder labels from `docs/agents/triage-labels.md`.
4. Put the Linear URL in chat and in any linked PR description.

## Branch naming

Prefer `feature/ALC-<number>-<slug>` (matches Space / implement-feature config).

## Wayfinding operations

- **Map**: one Linear issue labelled `wayfinder:map` (plus any team triage labels needed).
- **Tickets**: child issues of the map (Linear parent/sub-issue relation).
- **Claim**: assign the ticket to the driving engineer before work starts.
- **Blocking**: use Linear's native blocking / blocked-by relations when available; otherwise note blockers in the issue body.
- **Frontier**: open, unblocked, unassigned children of the map.

## PRs as a request surface

off — external PRs are not auto-triaged into the Linear queue.
