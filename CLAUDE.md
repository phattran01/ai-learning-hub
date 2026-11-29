# Claude in AI Learning Hub

@AGENTS.md

The import above loads the shared rules in AGENTS.md into every session (Claude Code reads AGENTS.md only when a repo has no CLAUDE.md, so with this file present a plain link would not load them). This file adds the Claude workflow.

The learner wants to learn everything Claude offers (models, effort, agents, Claude Code, the API, token usage and cost, MCP, the apps) and to keep it current. Accuracy against official documentation is the first priority.

## Commands

| Command | What it does | Agents it runs |
| --- | --- | --- |
| `/learn-start` | Read-only orientation: where the hub and the learner stand (lessons built, progress, unpublished work, open questions, review freshness), then asks what to do | none |
| `/learn-add <topic> [plan only]` | Researches a topic and adds it as a new course or section: research, plan, build, verify, record | doc-scout ×N → course-planner → page-builder ×N |
| `/learn-review [area]` | Checks the whole hub (or one area) against current official docs, writes a dated report in `docs/reviews/`, finds coverage gaps, and asks which fixes to apply | doc-scout ×N → fact-checker |
| `/learn-build <slugs \| course \| next>` | Builds lessons that are already planned | page-builder ×N |
| `/learn-next [done <slug>]` | Shows progress, records finished lessons, recommends what to study next | none |
| `/learn-publish` | Builds, fast-forwards `main`, pushes, and confirms the Pages deploy | none |
| `/journal` | Writes the Build journal entry and decisions for the session | none |

The commands are skills in `.claude/skills/`. All but `/learn-start`, `/learn-next`, and `/journal` run only when the user types them. Start a session with `/learn-start`.

## Agents, models, and effort

| Agent | Model and effort | Job |
| --- | --- | --- |
| `doc-scout` | Sonnet, medium | Reads current official docs for one topic and returns facts with sources. Many run in parallel. Read-only. |
| `course-planner` | Opus, high | Turns research into course and lesson specs in `docs/plan/learning-pathway.md`. |
| `fact-checker` | Opus, high | Judges pages and the plan against current docs: wrong, outdated, missing, and coverage gaps. Read-only. |
| `page-builder` | Opus, medium | Builds one lesson page and any reusable diagram component from its spec. |
| main session | whatever the session runs | Coordinates, verifies every result, fixes small things, journals, commits. |

Model and effort are set in each agent's frontmatter in `.claude/agents/`, so every session uses the same split.

### Why this split

The learner's starting point (2026-11-29) was "Opus high effort to research, Opus medium to build pages". It is kept with one refinement: research is two jobs.

- **Gathering** (fetching and reading many doc pages, pulling out facts) is reading, not reasoning. Sonnet does it well and much more cheaply, and it runs in parallel, one scout per topic.
- **Judging and planning** (what is current, what matters, what to teach in what order, whether a claim is right) is where Opus at high effort pays off. The planner and the fact-checker get the scouts' findings and fetch docs themselves only to settle doubts.
- **Building** a page from a detailed spec is execution, so Opus at medium effort is right. The quality of the diagrams and examples still benefits from Opus over Sonnet.
- **Small edits** (fix a link, update one fact, a typo) do not need a subagent: the main session does them inline.
- **Higher effort levels** (`xhigh`, `max`) are not used by default. Use them only for a hard one-off, such as redesigning the whole curriculum, and say so.

`/learn-review` checks this guidance too (models and effort are review areas). If the docs change what a model or effort level is best at, update this table and log a decision.

## The loop for adding content

1. **Research**: doc-scouts gather current facts in parallel.
2. **Plan**: `course-planner` writes or updates the lesson spec.
3. **Build**: `page-builder` turns each spec into a page. Independent lessons build in parallel, and no two agents edit the same file.
4. **Verify**: the main session runs `npm run build`, opens each page in the browser pane, clicks through the diagrams, and spot-checks facts. A subagent's result is evidence, not fact.
5. **Record**: update `docs/progress.md`, run `/journal`, and commit locally on a `learn/<topic>` or `review/<date>` branch.
6. **Publish**: only through `/learn-publish`.

Before starting multi-agent work, say in one line which agents will run and why.

## Files the commands use

| File | Purpose |
| --- | --- |
| `docs/learner-profile.md` | Who the learner is. Read before planning anything. |
| `docs/plan/learning-pathway.md` | The master course plan and every lesson spec. |
| `docs/progress.md` | The learner's lesson status and notes. |
| `docs/reviews/YYYY-MM-DD-review.md` | Dated accuracy reviews. |
| `src/content/docs/journal/` | The Build journal and decisions log (published on the site). |

## Publishing

Pushing to GitHub publishes the site. Push only when the user runs `/learn-publish` or explicitly says to push. Changes to GitHub settings (Pages source, branch protection) always need the user's explicit yes.

## Replies

End every reply with a **TL;DR**: one or two plain sentences on the outcome and anything waiting on the user.
