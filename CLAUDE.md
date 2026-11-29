# Claude in AI Learning Hub

Read [AGENTS.md](AGENTS.md) first. It holds the shared rules; this file adds the Claude workflow.

## Roles and models

The learner chose this split on 2026-11-29:

| Work | Who | Model and effort |
| --- | --- | --- |
| Course and lesson planning | `course-planner` subagent | Opus, high effort |
| Building lesson pages and diagrams | `page-builder` subagent | Opus, medium effort |
| Coordination, review, commits, journal | the main session | whatever the session runs |

Both subagents are defined in `.claude/agents/`, where the model and effort are set in frontmatter. The main session checks every subagent result (builds it, reads it) before committing. A subagent's claim is evidence, not fact.

## The loop for adding content

1. **Plan**: `course-planner` writes or updates the lesson spec in `docs/plan/learning-pathway.md`.
2. **Build**: `page-builder` turns one lesson spec into a page (and any new reusable diagram component).
3. **Verify**: the main session runs `npm run build`, previews the page, and fixes or sends it back.
4. **Document**: run the `journal` skill to write the Build journal entry and update the decisions log.
5. **Commit and publish**: commit on a branch and push only after the user's OK (see below).

Independent lessons can be built by several `page-builder` agents in parallel, as long as no two touch the same file (shared components and `custom.css` are edited by one agent at a time).

## Publishing

Pushing to GitHub publishes the site. Until the user gives standing approval for this repository, ask before every push. Changes to GitHub settings (Pages, branch protection) always need the user's explicit yes.

## Replies

End every reply with a **TL;DR**: one or two plain sentences on the outcome and anything waiting on the user.
