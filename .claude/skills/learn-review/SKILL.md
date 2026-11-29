---
name: learn-review
description: Review the whole hub against current official Claude documentation. Finds wrong, outdated, and missing content plus coverage gaps across everything Claude offers, writes a dated review report, and proposes fixes. Run when the user types /learn-review [area].
argument-hint: "[area, e.g. 'models' or 'claude code'; default: everything]"
disable-model-invocation: true
---

# /learn-review: keep the hub current

Scope: $ARGUMENTS (if empty, review everything).

## 1. Inventory (main session, inline)

- List every lesson page under `src/content/docs/courses/` and every course in `docs/plan/learning-pathway.md`.
- Read the most recent report in `docs/reviews/` (if any), so this review can say what changed since then.
- Group the content into review areas. When reviewing everything, always include these areas, even where the hub has no content yet, because they are how coverage gaps are found:
  1. Models: lineup, capabilities, context windows, deprecations
  2. Effort levels and extended thinking
  3. Token usage, pricing, prompt caching, batch, rate limits
  4. Claude Code: core workflow, CLAUDE.md and memory, settings and permissions
  5. Claude Code: skills, hooks, subagents, plugins, loops and scheduling, worktrees, headless and CI
  6. Agents: the Agent SDK and agent patterns
  7. MCP: spec, transports, servers, clients
  8. The Claude API and SDKs: messages, tool use, structured output, files, streaming
  9. Prompting and evaluation
  10. The Claude apps: web, desktop, mobile, artifacts, projects, connectors
- Tell the user in one line how many areas will be checked and which agents will run.

## 2. Gather current facts (doc-scout, Sonnet, in parallel)

Start one `doc-scout` per area, all in one message. Ask each to include changes from the last 90 days and anything deprecated.

## 3. Judge (fact-checker, Opus at high effort)

Give `fact-checker` the doc-scout results in full, plus the list of pages and plan sections to check. For a large hub, split the pages across two or three fact-checkers by area (no page goes to two checkers).

## 4. Mechanical checks (main session)

- Run `npm run build`. Note any errors or warnings.
- Check that every external link in the lessons still points to a live official page (the fact-checker results usually cover this; check the rest).

## 5. Report

Write `docs/reviews/YYYY-MM-DD-review.md` with:

- A summary: areas checked, the number of findings by severity, and what changed since the last review.
- The findings table (Severity, Location, Claim, Current fact, Source).
- Coverage gaps, ranked, each with a suggested `/learn-add` topic.
- A proposed fix list: which fixes are small edits (main session or `page-builder`), which need a new plan (`course-planner`).

Run the `journal` skill so the review appears in the Build journal, with a link to the report.

## 6. Ask before fixing

Show the user the summary and the fix list. Ask which fixes to apply. Do not change lessons until the user says which. Then apply them (small edits inline or with `page-builder`, larger ones through `course-planner` first), rebuild, and commit locally on a branch named `review/YYYY-MM-DD`.
