# Locus

Helps people in tech manage context switching by understanding **topics** that span tools — not by mirroring each app’s activity feed.

## Language

**Context**:
A bounded work identity (job, project, client) the user switches between.
_Avoid_: Workspace, account, environment

**Topic**:
A subject of work that can appear across multiple surfaces (e.g. the same initiative in Slack, GitHub, Jira, Email, Notion). Topics are correlated, not app-local events.
_Avoid_: Thread, notification, activity, feed item

**Surface**:
An external tool Locus reads or acts through (Slack, GitHub, Jira, Email, Notion, …).
_Avoid_: Integration (when you mean the tool itself), app, channel

**Switch**:
Moving attention from one Context to another.
_Avoid_: Handoff (prefer for resume-of-state within/across Contexts), multitask

**Next action**:
The single recommended thing to do now, grounded in cross-surface Topics — not “latest from Slack.”
_Avoid_: Todo, task list, digest

**Agent layer**:
Graph/loop orchestration (e.g. LangGraph) that correlates Topics across Surfaces and proposes Next actions.
_Avoid_: Bot, chatbot, automation script

**Frontier**:
Open, unblocked Wayfinder decision tickets ready to claim.
_Avoid_: Backlog (that’s the whole open set, not only takeable work)
