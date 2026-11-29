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

## D-006: Deploy with GitHub Actions

**Date:** 2026-11-29 · **Status:** accepted

`.github/workflows/deploy.yml` builds the site with the official `withastro/action` and publishes it with `actions/deploy-pages` on every push to `main`. The repository's Pages source must be set to **GitHub Actions** (a one-time settings change).
