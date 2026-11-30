---
title: "2026-11-29: Milestone M2 built"
description: Two diagram components and three lessons (hooks, subagents, sessions and worktrees), checked against the docs and in the browser.
sidebar:
  order: 5
---

## Goal

Build the next three unbuilt lessons, which are milestone M2: L1.4 Hooks, L1.5 Subagents, and L1.6 Sessions and worktrees, with the two diagram components they need.

## What we did

1. **`Timeline` was built first, alone**, because it edits the shared `custom.css`. It has two variants: `lifecycle` (a token moving along hook events) and `lanes` (sessions forking and ending under a git strip).
2. **The main session settled the spec's one `[VERIFY]` item** while that ran: how to start a Python hook on Windows. The docs describe an exec form (`command` plus `args`, no shell), but give no Python example for Windows. The page says its example is built from those rules.
3. **`FanOut`, Hooks, and Sessions and worktrees were built at the same time.** Their files did not overlap. Subagents followed once `FanOut` existed. All builders shared one dev server ([D-010](../decisions/#d-010-parallel-builders-share-one-dev-server-exercises-only-change-things-in-a-sandbox)).
4. **The hook scripts were tested** by their builder on Windows by piping sample events to them. None ran inside a live Claude Code session.
5. **The main session verified the result:**
   - The production build passes (23 pages), with no broken links on the new pages or the course overview.
   - Every step of each page's diagrams was clicked, with no console errors. `FanOut`'s pinned "without" step also switches the toggle.
   - No sideways scroll at 375px on the three pages.
   - Selected claims were checked against the docs. Not every claim on the pages was re-checked.
6. **`.claude/worktrees/` was added to this hub's `.gitignore`**, as the worktrees docs recommend, with the learner's yes.

## What this run cost

About 751k subagent tokens: 129k for `Timeline`, 145k for `FanOut`, 171k for Hooks, 138k for Subagents, 103k for Sessions and worktrees, and 65k for the docs lookup.

## Claude features used, and what they teach

| Feature | How it was used here | Where it is taught |
| --- | --- | --- |
| Subagents, sequential then parallel | Components that share a file ran one at a time; lessons ran together | [L1.5 Subagents](../../courses/claude-code-workflows/subagents/) |
| Background subagents | The main session checked facts while builders worked | [L1.5 Subagents](../../courses/claude-code-workflows/subagents/) |
| Per-agent model and effort | Builders ran on Opus at medium effort | [L0.4 Models and effort levels](../../courses/foundations/models-and-effort/) |
| Verification by the main session | Build, link check, clicking through diagrams, reading the docs directly | [L0.1 The agentic loop](../../courses/foundations/agentic-loop/) |

## Problems and fixes

- **A mistyped command did nothing.** `/earn-build next` is not a command. The run started when `/learn-build next` was typed.
- **A docs lookup came back with gaps.** The hooks page is about 300,000 characters and the lookup read only part of it, so it could not answer several questions. Downloading the Markdown version of the page and searching it settled them. The lesson builders then used the same files.
- **The spec and the docs disagreed, and the pages follow the docs.** The main ones:
  - On Windows, a hook that matches only `Bash` misses commands run through PowerShell. The pages use `Bash|PowerShell`.
  - A hook that crashes does not block. `"onFailure": "block"` makes it block.
  - A hook's deny can be overridden by an installed mod on machines without managed settings or a Team or Enterprise login.
  - On Windows, "don't ask again" approvals stay with the worktree instead of going to the main checkout.
  - With fork mode on (the default), an interactive session cannot wait for a subagent in the foreground.
- **The gallery example had wrong shields.** It marked `PermissionRequest` as blockable and `PreCompact` as not. Both were corrected from the docs' table.
- **The spec's nested subagent step conflicts with its own workers.** Auditors limited to Read, Grep, and Glob cannot spawn a child. The page shows the step as a conditional.
- **Component gaps, left for later:** `Timeline` cannot dim a lane. `FanOut` cannot change a worker's badges per step, and its `pipeline` and `eval` variants are not built.

## Next

- Study: `/learn-next` still recommends L0.1.
- Publish M2 with `/learn-publish` when ready.
- Build M1.5 (`PathwayMap`, which is not a lesson, so `/learn-build next` skips it) and M3 (L1.7 to L1.10).
- Bring the M2 specs in the course plan in line with the corrections above.
- Answer the plan's open questions before M6 (API access for Track 4).
