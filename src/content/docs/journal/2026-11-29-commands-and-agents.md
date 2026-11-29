---
title: "2026-11-29: Commands and the agent team"
description: Adding the /learn-* slash commands, two new agents, and a cheaper way to research.
sidebar:
  order: 2
---

## Goal

Turn the content workflow into repeatable commands, widen the hub's scope to everything Claude offers, and choose the most efficient models and effort levels for each job.

## What we did

1. **Widened the scope** in `docs/learner-profile.md`: the hub now covers models, effort, token usage and cost, the API, and the Claude apps, not just Claude Code, agents, and prompting.
2. **Reviewed the model split.** The request was "Opus high effort to research, Opus medium to build pages". Building stays as requested. Research was split into gathering (Sonnet) and judging (Opus at high effort) ([D-007](../decisions/#d-007-research-is-split-into-gathering-sonnet-and-judging-opus-at-high-effort)).
3. **Added two agents**: `doc-scout` (Sonnet, medium; reads docs in parallel, read-only) and `fact-checker` (Opus, high; judges accuracy and coverage, read-only).
4. **Added five commands** as skills ([D-008](../decisions/#d-008-slash-commands-for-the-content-loop)):
   - `/learn-add <topic>`: research, plan, build, verify, and record a new section.
   - `/learn-review [area]`: check everything against current docs across ten areas, write a dated report, and ask which fixes to apply.
   - `/learn-build <slugs | course | next>`: build planned lessons in parallel.
   - `/learn-next`: track progress and recommend the next lesson.
   - `/learn-publish`: build, push, and confirm the Pages deploy.
5. **Rewrote `CLAUDE.md`** around the commands, the agent table, and the reasoning behind each model choice. Added `docs/progress.md`.

## Claude features used, and what they teach

| Feature | How it was used here | Where it is taught |
| --- | --- | --- |
| Skills as slash commands | Each `/learn-*` command is a `SKILL.md` with `$ARGUMENTS` and an `argument-hint` | Track 1: skills |
| `disable-model-invocation` | Commands that cost a lot or push code run only when typed, never on Claude's own initiative | Track 1: skills |
| Subagent frontmatter (`model`, `effort`, `tools`) | Each agent has the model, effort, and tool access its job needs; reviewers are read-only | Track 1: subagents |
| Fan-out and fan-in | Many cheap scouts in parallel, then one expensive judge | Track 1: subagents and parallelism |
| Matching the model to the task | Reading goes to Sonnet, judgment to Opus at high effort, execution to Opus at medium effort | Models, tokens, and cost |

## Problems and fixes

- **Subagents cannot start other subagents**, so a scout-then-planner pipeline cannot live inside one agent. The commands run in the main session, which starts the scouts, collects their results, and hands them to the planner or fact-checker.
- **The pathway planner was already running** with the older, narrower scope. Its plan needs a follow-up pass to add the models, tokens, and platform tracks.

## Next

- Finish and review the learning pathway, including the new tracks.
- First run of `/learn-build next` for the first milestone.
- Publish when the user is ready.
