---
title: Decisions log
description: Every decision that shapes the hub, why it was made, and what it rules out.
sidebar:
  order: 0
---

Each decision gets a number, a date, and the reasoning. A decision is never deleted: if it changes, a new entry replaces it and the old one is marked superseded.

## D-001: Astro + Starlight on GitHub Pages

**Date:** 2026-11-29 · **Status:** accepted

The site is built with [Astro](https://docs.astro.build) and its documentation theme [Starlight](https://starlight.astro.build), and served by GitHub Pages.

- **Why:** lessons are written in MDX, which is Markdown that can embed interactive components, so animated diagrams sit inline with the text. Starlight provides navigation, search, dark mode, and accessible layout for free. Astro outputs a static site with no server, so Pages can host it at no cost.
- **Considered:** MkDocs Material (Python-native and familiar to data engineers, but embedding reusable interactive components is clumsier) and plain HTML (no build step, but every page repeats layout and nav by hand).
- **Cost:** needs Node 22.23.4 or newer locally (see D-005).

## D-002: Diagrams are hand-written SVG components

**Date:** 2026-11-29 · **Status:** accepted

Each diagram type is an Astro component in `src/components/diagrams/` that draws SVG and animates it with a small amount of vanilla JavaScript. No animation library for now.

- **Why:** SVG scales cleanly, takes theme colors from CSS variables, and stays accessible (real text, keyboard focus). Components with props mean one `LoopDiagram` can serve every lesson that needs a cycle.
- **Rules:** every diagram has a text equivalent, keyboard controls, a pause button, and respects `prefers-reduced-motion`.
- **Revisit if:** a diagram needs timeline choreography that is painful by hand. GSAP or Motion would be the candidates.

## D-003: Opus at high effort plans, Opus at medium effort builds

**Date:** 2026-11-29 · **Status:** accepted (learner's choice)

Course and lesson planning runs on Claude Opus at high effort. Page and diagram building runs on Claude Opus at medium effort. Both are encoded as subagents in `.claude/agents/`, so the split is applied the same way in every session.

- **Why:** planning is where accuracy and judgment matter most (what to teach, in what order, and whether the facts are current). Building from a detailed spec is more mechanical, so medium effort is faster and cheaper at the same quality.

## D-004: The process is documented on the site

**Date:** 2026-11-29 · **Status:** accepted

The Build journal and this decisions log are pages on the site, not files hidden in the repository. Repository-only documents are limited to inputs: the learner profile (`docs/learner-profile.md`) and the course plan (`docs/plan/learning-pathway.md`).

- **Why:** the learner wants everything documented and learned from. Building the hub with Claude is itself a worked example of the techniques the courses teach.

## D-005: Node 22.23.5 locally

**Date:** 2026-11-29 · **Status:** accepted

Astro 7 requires Node 22.23.4 or newer, and the machine had 22.14.0. Node was updated in place to 22.23.5 with `winget upgrade OpenJS.NodeJS.22`, keeping the same major version so other projects are unaffected.

## D-007: Research is split into gathering (Sonnet) and judging (Opus at high effort)

**Date:** 2026-11-29 · **Status:** accepted · **Refines:** D-003

Research now runs in two stages. `doc-scout` agents (Sonnet, medium effort) read the official docs in parallel, one topic each, and return facts with sources. `course-planner` and `fact-checker` (Opus, high effort) do the judging: planning lessons, deciding what is current, and catching wrong or missing content. Building stays on Opus at medium effort.

- **Why:** fetching and extracting from dozens of pages is reading, not reasoning, so Opus at high effort would mostly spend tokens on reading. Splitting it lets research run in parallel and puts the expensive model where judgment matters.
- **Considered:** Opus at high effort for all research (the original plan: simpler, but slower and costlier for the same facts), and Sonnet for building pages (cheaper, but diagram and example quality matters most there).

## D-008: Slash commands for the content loop

**Date:** 2026-11-29 · **Status:** accepted

The content workflow is exposed as skills: `/learn-start`, `/learn-add`, `/learn-review`, `/learn-build`, `/learn-next`, `/learn-publish`, and `/journal`. `/learn-start` (added later the same day) is a read-only orientation for the start of a session. It reports where the hub and the learner stand, and flags when a `/learn-review` is due. Commands that start several agents or push to GitHub run only when the user types them (`disable-model-invocation: true`).

- **Why:** the same steps (research, plan, build, verify, record) run every time, without having to be re-explained. Each command is also a working example for the skills lesson.

## D-009: The planner's fixes to the hub itself

**Date:** 2026-11-29 · **Status:** accepted

The first pathway plan found three problems in the hub, and all three were fixed:

1. **CLAUDE.md imports AGENTS.md** with `@AGENTS.md`. Claude Code reads AGENTS.md only when a repo has no CLAUDE.md, so with a CLAUDE.md present a plain Markdown link left the shared rules unloaded. (Wording corrected while building L1.1: the first version said Claude Code never reads AGENTS.md.)
2. **The agentic loop diagram shows the docs' three phases** (gather context, take action, verify results) instead of four. Planning is described as the reasoning between tool calls. Accuracy against the docs beats a tidier teaching model.
3. **Course sidebar groups are listed explicitly** in `astro.config.mjs`, in track order. Starlight's `autogenerate` would sort course folders alphabetically and put Agents and MCP first. `/learn-add` and `/learn-build` add a group whenever they create a course.

- **Why it matters:** the planner checks the hub against the docs, not just the lessons. That is the pattern `/learn-review` repeats.

## D-010: Parallel builders share one dev server; exercises only change things in a sandbox

**Date:** 2026-11-29 · **Status:** accepted

Two rules came out of building milestone M1 with eight builders at once:

1. **Parallel builders do not run `npm run build`.** Eight builds writing to `dist/` at once would collide. The main session starts one dev server, each builder checks its own page there, and the main session runs a single production build at the end. `/learn-build` and `page-builder` now say so.
2. **Exercise location depends on whether a step changes anything.** Read-only steps (asking questions, `/context`, plan mode without approving) can use the learner's own repos, where they teach the most. Steps that change files, settings, hooks, or CI run in this hub or a scratch sandbox. The first builder brief said "never a production repo" for every step, which moved harmless read-only exercises out of real repos; the brief was corrected mid-run.

- **Why:** builds are the one shared resource parallel builders touch, and real repos are where read-only practice is most useful.

## D-006: Deploy with GitHub Actions

**Date:** 2026-11-29 · **Status:** accepted

`.github/workflows/deploy.yml` builds the site with the official `withastro/action` and publishes it with `actions/deploy-pages` on every push to `main`. The repository's Pages source must be set to **GitHub Actions** (a one-time settings change, done on 2026-11-29 when M1 was first published).

- **Cost:** none. GitHub doesn't bill standard runners for public repositories or for Pages, and the first deploy ran even while the account's private-repo Actions usage was blocked.
