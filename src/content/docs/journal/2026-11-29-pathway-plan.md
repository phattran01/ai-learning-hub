---
title: "2026-11-29: The learning pathway plan"
description: What the Opus high-effort planner produced, what it found wrong in the hub, and the follow-up for the new tracks.
sidebar:
  order: 3
---

## Goal

Get a complete, buildable course plan from the `course-planner` agent (Opus, high effort), check it, and act on what it found.

## What we did

1. **The planner ran in the background** for about 20 minutes, reading roughly 40 official pages across code.claude.com, platform.claude.com, and modelcontextprotocol.io. It made 80 tool calls and used about 500k tokens.
2. **It wrote `docs/plan/learning-pathway.md`**: 33 lesson specs across Foundations, Claude Code workflows, Agents and MCP, Prompting and evaluation, and an elective, totalling about 58 hours. Each spec has objectives, concepts with sources, a data-engineering example, an animated diagram spec, an exercise, and a self-check.
3. **It designed a component library** of 13 reusable diagram types (SequenceFlow, ContextMeter, DialSelector, LayerStack, FanOut, Timeline, PipelineFlow, PathwayMap, and more), so lessons share components instead of one-off drawings.
4. **It found three problems in the hub itself**, which were fixed ([D-009](../decisions/#d-009-the-planners-fixes-to-the-hub-itself)): the AGENTS.md import, the four-step loop diagram, and the sidebar order.
5. **A follow-up message was sent to the same planner** to add Track 4 (Models, tokens, and cost) and Track 5 (The wider platform, which absorbs the elective). Sending it to the same agent, rather than starting a new one, keeps the research it already did.

## Claude features used, and what they teach

| Feature | How it was used here | Where it is taught |
| --- | --- | --- |
| Background subagent | The planner ran for 20 minutes while the main session built commands | Track 1: subagents |
| Resuming a finished subagent | A follow-up went to the same planner, with its context intact | Track 1: subagents |
| `@` imports in CLAUDE.md | `@AGENTS.md` loads the shared rules into every session | Track 1: CLAUDE.md and memory |
| Subagent output is evidence | The plan was read and its claims spot-checked before acting on it | Track 1: subagents |

## Problems and fixes

- **The docs had moved on from memory in several places**, and the plan follows the docs:
  - MCP spec `2026-07-28` is stateless and deprecates roots, sampling, and logging.
  - The Python MCP SDK class is now `MCPServer`.
  - "Routines" are now cloud scheduled tasks.
  - Claude Code's default effort differs from the API's default for some models.
- **Unverified items are tagged `[VERIFY]`** in the plan (section 7) and are checked again when their lesson is built.
- **The scope changed mid-run**, so the plan needed a second pass for the new tracks.

## Next

- Review the planner's second pass (Tracks 4 and 5).
- Answer the plan's open questions (section 6).
- Build milestone M1: six diagram components, then eight lessons.
