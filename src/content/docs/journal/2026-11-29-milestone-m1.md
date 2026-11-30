---
title: "2026-11-29: Milestone M1 built"
description: Six diagram components, then eight lessons built in parallel, checked against the docs and in the browser.
sidebar:
  order: 4
---

## Goal

Build milestone M1: the six diagram components it needs, then the eight lessons (all five Foundations lessons and the first three Claude Code workflows lessons), with every fact checked against current official docs.

## What we did

1. **One builder made the six components** (Opus, medium effort): `SequenceFlow`, `ContextMeter`, `DialSelector`, `LayerStack`, `ComparisonMatrix`, and `FileTree`. It also pulled the play/pause and step logic into a shared `stepPlayer.ts` and `DiagramControls.astro`, and moved `LoopDiagram` onto it. A draft gallery page (`/dev/components/`, shown only in dev) has a working example of each one.
2. **The main session checked every component in the browser.** It clicked each step, checked pause and play, the highlighted text, and the console, and took screenshots.
3. **One spec number was wrong.** The builder noticed that the L0.2 context-meter segments added up to 22,185, not the 22,225 the spec stated. A quick read of the docs page found the cause: the plan had left out the docs' 40-token follow-up prompt. With it, every total matches the docs.
4. **Eight builders ran at once**, one per lesson, all on Opus at medium effort. Each lesson is its own file, so they could not collide. They checked their pages on one shared dev server instead of building ([D-010](../decisions/#d-010-parallel-builders-share-one-dev-server-exercises-only-change-things-in-a-sandbox)), and each checked its claims against the official docs.
5. **A correction went out mid-run.** The first brief kept every exercise out of real repos. The L0.1 result showed that was too strict, so the other seven builders were told: read-only steps may use your own repos, and steps that change things use a sandbox.
6. **The main session verified the result:**
   - The production build passes.
   - All 13 diagrams on the eight pages step correctly.
   - No broken internal links. Seven links point to planned lessons and will work once those are built.
   - No private names appear on the pages.
   - No sideways scroll at phone width, after one CSS fix.

## What this run cost

About 1.19 million subagent tokens: 244k for the component builder, 104k to 132k per lesson builder (932k for all eight), and 13k for one docs lookup. Each lesson builder finished in about two to three minutes, because they ran in parallel.

## Claude features used, and what they teach

| Feature | How it was used here | Where it is taught |
| --- | --- | --- |
| Parallel background subagents | Eight builders, one per file, at the same time | Track 1: parallel agents |
| Messaging running subagents | One correction sent to seven builders mid-run | Track 1: subagents |
| Per-agent model and effort | Builders ran on Opus at medium effort | L0.4 Models and effort levels |
| Verification by the main session | Build, link check, clicking through diagrams, a phone-width check | L0.1 The agentic loop (verify phase) |

## Problems and fixes

- **The builders found places where the docs had moved on:**
  - A `Read` deny now also blocks `cat`, `head`, `tail`, `sed`, and `tee`.
  - Path-scoped rules load when a matching file is touched, not at startup.
  - The docs' trigger table now includes output styles and code intelligence plugins.
  - The plan-mode approval options are worded differently depending on which modes are available.

  Every page follows the docs.
- **The hub's own CLAUDE.md overstated a fact.** It said Claude Code reads CLAUDE.md, not AGENTS.md. In fact, Claude Code reads AGENTS.md when a repo has no CLAUDE.md. The L1.1 builder caught it, and CLAUDE.md, D-009, and the lesson were corrected.
- **The FileTree text list widened the page on phones.** Long paths could not wrap. The shared `.diagram-details` style now wraps them for every diagram.
- **Component gaps, left for later:** `ComparisonMatrix` has no filter chips, `DialSelector` has no notice caption, its prompt bubble fits only about 34 characters, and `LayerStack` cannot animate the skill "splice" step. Each lesson works around its gap with text.
- **Animation looked frozen in a hidden browser pane.** The browser throttles animation frames when the pane is hidden. Step jumps and readouts confirmed the code was working.

## Published

M1 went live the same day at https://phattran01.github.io/ai-learning-hub/. The learner's account had GitHub Actions blocked for private-repo usage, so the first push was a test. The deploy workflow still ran, because GitHub doesn't bill standard runners for public repositories or for Pages. The build passed; the deploy step failed only because Pages was not turned on yet. With the learner's yes, Pages was enabled with the **GitHub Actions** source (`gh api -X POST repos/<owner>/<repo>/pages -f build_type=workflow`), and rerunning the failed job deployed the site.

## Next

- Study M1: start with `/learn-next`, which recommends L0.1.
- Build M1.5 (the `PathwayMap` component) and M2 when ready (`/learn-build next`).
- Answer the plan's open questions before M6 (API access for Track 4).
