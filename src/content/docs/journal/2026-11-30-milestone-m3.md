---
title: "2026-11-30: Most of milestone M3 built"
description: Two new diagram components, a second FanOut variant, and three lessons (parallel work, loops, headless), checked against the docs and in the browser.
sidebar:
  order: 6
---

## Goal

Build the next three unbuilt lessons: L1.7 Parallel work at scale, L1.8 Loops, goals, and scheduling, and L1.9 Headless Claude and CI. Only L1.10, the capstone, is left in milestone M3 and in Track 1.

## What we did

1. **The current docs pages were downloaded first**, as Markdown, so every builder searched the same copies.
2. **Three component builds ran one after another**, because they all edit `custom.css`: `DecisionTree`, `PipelineFlow`, and a `pipeline` variant of `FanOut`.
3. **Each lesson started as soon as its components existed** ([D-010](../decisions/#d-010-parallel-builders-share-one-dev-server-exercises-only-change-things-in-a-sandbox)). L1.8 needed nothing new, so it ran next to the first component. L1.9 ran next to the `FanOut` variant, and L1.7 came last.
4. **The main session verified the result:**
   - The production build passes. A link check over every course page found only two dead links, both from L0.4 to Track 4 lessons that are planned.
   - Every step of the six diagrams was clicked. The consoles were clean.
   - No sideways scroll at 375px on the three new pages or on Subagents.
   - Selected claims were checked against the docs and the action's own repository. Not every claim was re-checked.
5. **Small fixes by the main session:** a clipped label in the L1.8 timeline, two wordings in L1.9, a Git Bash tip in L1.8, a gallery sample, and links from older lessons to the new ones.

## What this run cost

About 968k subagent tokens: 136k for `DecisionTree`, 141k for `PipelineFlow`, 184k for the `FanOut` variant, 137k for L1.8, 192k for L1.9, and 178k for L1.7.

## Claude features used, and what they teach

| Feature | How it was used here | Where it is taught |
| --- | --- | --- |
| Subagents with a shared-file rule | Components ran in sequence; lessons ran beside them | [L1.5 Subagents](../../courses/claude-code-workflows/subagents/) |
| Choosing a parallel approach | One conversation coordinated the builders, so subagents fit, not a workflow or a team | [L1.7 Parallel work at scale](../../courses/claude-code-workflows/parallel-agents/) |
| Verification by the main session | Build, link check, browser, reading the docs directly | [L0.1 The agentic loop](../../courses/foundations/agentic-loop/) |

## Problems and fixes

- **Official sources disagree about the GitHub action.** The action's own docs say it starts in auto mode, while the Claude Code page says a plain prompt has no shell access until you grant it. The page sets the permission mode explicitly. The action's usage page also describes `github_token` as being for your own GitHub App, while its security page recommends `GITHUB_TOKEN` in one case. The lesson says so next to its advice.
- **The spec's CI workflow would not have worked.** It never allowed the `dbt ls` command that the skill runs, and it granted write access to pull requests without a tool that could post. The page has a corrected workflow.
- **The `permissions` block does not limit the action's default token.** Without `github_token`, the action uses the Claude App token, which has its own write access.
- **The spec's 40-model workflow is 51 agents.** That is over the default size guideline (under 10) and the 25-agent warning. The page teaches this.
- **Agent teams' shared task list is not guaranteed.** It needs the Task tools, which some models do not have by default.
- **One claim is not in the web docs.** That later `pipeline()` stages can start before earlier ones finish comes from the script-writing reference inside Claude Code. The page names that source.
- **Git Bash rewrites `claude -p "/skill"`** into a Windows path. `MSYS_NO_PATHCONV=1` fixes it; L1.8 and L1.9 have a tip.
- **The basic `FanOut` could not share a file with the new variant.** `FanOut` now picks between `FanOutBasic` and `FanOutPipeline`. The builder compared the basic figures' HTML before and after and found them identical.
- **Component gaps, left for later:** `Timeline` has no turn spans or axis labels, `PipelineFlow` cannot give a passed gate its own text per run, and `DecisionTree`'s follow-up question has the same answers for every leaf.

## Not tested

No exercise was run in a live Claude Code session, and no workflow ran on GitHub. The L1.9 script was tested against a stand-in for `claude`. Its `jq` lines were not run, because `jq` is not installed on this machine.

## Next

- Study: `/learn-next` still recommends L0.1.
- Publish M2 and M3 so far with `/learn-publish` when ready.
- Build L1.10 to finish Track 1, then M1.5 (`PathwayMap`), then M4.
- Bring the M2 and M3 specs in the course plan in line with the corrections in these entries.
- Run the first `/learn-review`. It should cover the GitHub action sources that disagree.
- Answer the plan's open questions before M6 (API access for Track 4).
