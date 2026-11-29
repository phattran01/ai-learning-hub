---
title: "2026-11-29: Project setup"
description: Choosing the stack, scaffolding the site, the first animated diagram, and starting the course planner.
sidebar:
  order: 1
---

## Goal

Turn an empty GitHub repository into a working learning site with a documented process, and start planning the learning pathway.

## What we did

1. **Cloned** the empty repository `phattran01/ai-learning-hub` to the Desktop.
2. **Captured the learner profile** (`docs/learner-profile.md`) from four questions: current toolkit, Claude experience, focus areas, and whether Node could be updated. Every course is tailored from this file.
3. **Updated Node** from 22.14.0 to 22.23.5, because Astro 7 refused to run on the older version ([D-005](../decisions/#d-005-node-22235-locally)).
4. **Scaffolded** Astro + Starlight with `npm create astro@latest . -- --template starlight` ([D-001](../decisions/#d-001-astro--starlight-on-github-pages)).
5. **Built the first diagram component**, `LoopDiagram`, and used it on [Start here](../../start-here/) to show the agentic loop ([D-002](../decisions/#d-002-diagrams-are-hand-written-svg-components)).
6. **Wrote the rules**: `AGENTS.md` (shared rules), `CLAUDE.md` (the plan, build, verify, document loop), and this journal ([D-004](../decisions/#d-004-the-process-is-documented-on-the-site)).
7. **Defined two subagents**: `course-planner` (Opus, high effort) and `page-builder` (Opus, medium effort) ([D-003](../decisions/#d-003-opus-at-high-effort-plans-opus-at-medium-effort-builds)).
8. **Started the course planner** in the background to research current Claude documentation and draft the full pathway while the site was being built.
9. **Added the deploy workflow** for GitHub Pages ([D-006](../decisions/#d-006-deploy-with-github-actions)).

## Claude features used, and what they teach

| Feature | How it was used here | Where it is taught |
| --- | --- | --- |
| Asking the user structured questions | Four multiple-choice questions built the learner profile in one step | Track 1: working with Claude Code |
| Background subagent with a model and effort override | The planner ran on Opus at high effort while the main session kept building | Track 1: subagents and parallelism |
| CLAUDE.md and AGENTS.md | Project rules every future session loads automatically | Track 1: CLAUDE.md and memory |
| Custom subagent definitions | `.claude/agents/*.md` fixes model and effort per role | Track 1: subagents |
| Skills | `.claude/skills/journal` makes "document the session" one repeatable command | Track 1: skills |

## Problems and fixes

- **`create-astro` ignored its flags in PowerShell.** Windows PowerShell 5.1 strips a bare `--` before handing arguments to `npm`, so the template flags never reached `create-astro` and it fell back to an interactive prompt. Running the command through `cmd /c "..."` passed the arguments intact.
- **The Starlight sidebar API had changed.** The first build failed: Starlight v0.39 removed `autogenerate` with a `label` on a sidebar group. The fix is a group with `items: [{ autogenerate: { directory: '...' } }]`. The lesson is the reason AGENTS.md rule 2 exists: Claude's memory of a library can lag the current release, so the build (and the official docs) is the source of truth, not recall.
- **The diagram pulse covered the step labels.** In SVG, later elements draw on top of earlier ones, so the pulse was moved before the nodes and now passes behind them.
- **Node engine check.** `create-astro` warned, and Astro 7 needs Node 22.23.4 or newer. Fixed by the in-place update above.

## Next

- Review the planner's pathway (`docs/plan/learning-pathway.md`) and turn it into the animated pathway map.
- Build the first milestone of lessons with `page-builder`.
- Push to GitHub and switch Pages to GitHub Actions so the site goes live.
