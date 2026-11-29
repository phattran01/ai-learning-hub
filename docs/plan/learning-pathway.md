# Learning pathway (course plan)

Status: v2 draft for review. Written 2026-11-29 by the `course-planner` subagent (Claude Opus 5.5, high effort).
v2 (same day): the learner widened the scope to "everything Claude offers, kept current" (learner profile focus areas 4 and 5). Added Track 4 "Models, tokens, and cost" and Track 5 "The wider platform"; the former Elective (E.1 to E.4) is folded into Track 5 as lessons L5.7 to L5.10 and the "Elective" label is retired. Main-session decisions (`@AGENTS.md` import, three-phase Start-here diagram, explicit sidebar groups) are reflected below.
Input: [docs/learner-profile.md](../learner-profile.md). Every Claude feature below was checked against the official documentation on 2026-11-29; sources are listed per lesson and in full in section 8. Items that could not be verified are flagged with **[VERIFY]** and collected in section 7.

This file is the single source the `page-builder` subagent builds from. It is long on purpose: each lesson spec is meant to be buildable without new research.

---

## 0. How to build from this plan (read first, page-builder)

- **One lesson = one page** at `src/content/docs/courses/<course-slug>/<lesson-slug>.mdx`. Course slugs and lesson slugs are given in each spec header as `courses/<course>/<lesson>`.
- **Frontmatter**: `title`, `description` (the one-line outcome), `sidebar.order` (the lesson number within the course, given in each spec).
- **Page sections, in order** (from `.claude/agents/page-builder.md`): Objectives, the diagram, Concepts, Your stack, Exercise, Self-check (answers in `<details>`), Sources.
- **Each course also gets an `index.mdx`** (course overview: outcome, prerequisites, estimated hours, lesson list) with `sidebar.order: 0`. Content for it is in section 2.
- **Diagrams**: reuse the components in section 5. `LoopDiagram.astro` already exists; the others are specified in 5.2 and should be built once, as reusable components with props, following the `LoopDiagram` pattern (theme variables, pause/play, click and keyboard step selection, text details list, offscreen pause, no autoplay under `prefers-reduced-motion`).
- **Numbers labelled "illustrative"** come from the docs' own example sessions; show them with that label, never as measurements.
- **Version-gated behaviour**: the docs mention many `v2.1.xxx` minimums. Do not put version numbers on pages unless a spec says so; say "current Claude Code" instead.
- **Privacy**: the site is public. Exercises say "your infrastructure repo" or "your dbt project", never a project, employer, or account name.
- **Links**: the site is served under `/ai-learning-hub/`; use relative links between lessons. Link official docs with the canonical URLs in each spec's Sources (no `.md` suffix).
- **Cross-lesson links** use the lesson IDs below (L0.1 ... L5.10); turn them into relative links once the target page exists, otherwise plain text.
- **Sidebar**: course groups are listed explicitly in `astro.config.mjs` in track order; the main session (or `/learn-add`, `/learn-build`) adds a group when a course is first built. page-builder never edits `astro.config.mjs`.
- **Prices, limits, and defaults go stale fastest.** Every number in Tracks 4 and 5 (prices, rate limits, defaults, TTLs) carries its source URL on the page and a "checked on" date, so `/learn-review` can re-check it.

---

## 1. Pathway overview

### 1.1 Goal

Turn daily Claude Code use into deliberate use: the learner should be able to explain *why* each feature behaves as it does (the loop, the context window, permissions, effort), choose the right extension for a job (CLAUDE.md vs rule vs skill vs hook vs subagent vs MCP), build MCP servers and Agent SDK agents that work against their data stack, and measure LLM output quality with evals instead of eyeballing it. Then widen to everything else Claude offers: choose models and effort with a cost model in mind (tokens, caching, batch, rate limits, prices), and use the wider platform (the API and SDKs, Managed Agents, the Claude apps, artifacts, connectors, Claude in Chrome, and the API inside data pipelines). The hub is kept current through `/learn-review`, so every lesson cites the docs it depends on.

### 1.2 How the tracks fit together

```
Track 0  Foundations (mental models)  ──►  Track 1  Claude Code workflows (daily tooling)
   │                                                │
   │                                                ├──►  Track 2  Agents + MCP for data systems
   │                                                │            (uses skills, hooks, headless from Track 1)
   │                                                └──►  Track 3  Prompting + evaluation
   │                                                             (evaluates skills from Track 1, agents from Track 2)
   │                                                                   │
   └── L0.4 / L0.2 (intro) ─────────────────────────────────►  Track 4  Models, tokens, and cost
                                                                       │   (deep dive on L0.4 and L0.2; uses evals from Track 3)
                                                                       ▼
                                                               Track 5  The wider platform
                                                                   (API, SDKs, Managed Agents, apps; data-pipeline lessons
                                                                    apply Track 4's caching, batch, and pricing)
```

- **Track 0** is short and conceptual. Every later lesson points back to one of its five mental models (loop, context, permissions, effort, extension map).
- **Track 1** is the priority-1 focus. Each lesson takes one feature the learner already uses and rebuilds the mental model, then applies it in their own repo.
- **Track 2** (priority 2) moves from *using* Claude Code to *building* with the same machinery: MCP servers for warehouses and catalogs, then Agent SDK agents.
- **Track 3** (priority 3) is how to know any of it works: prompt structure, structured output, evals, LLM-as-judge, and finally evaluating the learner's own skills with `claude plugin eval`.
- **Track 4** (priority 4) is the cost and capacity model behind every choice: the model family, effort and thinking in the API vs Claude Code, context windows, where tokens go in a session, prompt caching, batch and rate limits, pricing, and picking model plus effort per task (with this hub's agent split as the live example).
- **Track 5** (priority 5) covers the rest of the platform: the Claude API and SDKs (messages, tool use, files, streaming), Managed Agents, the Claude apps (web, desktop, mobile; projects, artifacts, connectors, Claude in Chrome), and four data-pipeline lessons (the former Elective).

**Placement of Track 4.** Track 4 stays after Track 3, per the priority order. The docs don't force an earlier placement: L0.4 already teaches the Claude Code side of models and effort, and L0.2 teaches the context window, which is enough for Tracks 1 to 3. Track 4 adds the API side, the numbers (prices, limits, cache multipliers), and the measuring habit, which needs Track 3's evals (an effort sweep is an eval). One optional detour: **L4.4 (where tokens go in a Claude Code session)** has only L0.2 as a hard prerequisite, so a learner worried about usage limits can take it any time after Track 0. L0.4 and L0.2 link forward to L4.2, L4.4, and L4.8.

### 1.3 Size and pace

| Track | Lessons | Est. hours | Weeks at ~4 h/week |
| --- | --- | --- | --- |
| 0. Foundations | 5 | 6 | 1.5 |
| 1. Claude Code workflows | 10 | 18 | 4.5 |
| 2. Agents and MCP for data systems | 8 | 17 | 4 |
| 3. Prompting and evaluation | 6 | 11 | 3 |
| 4. Models, tokens, and cost | 8 | 13 | 3.5 |
| 5. The wider platform | 10 | 16 | 4 |
| **Total** | **47** | **81** | **~20** |

Suggested rhythm: one lesson per sitting (60 to 120 minutes: watch the diagram, read concepts, do the exercise in a real repo, write a one-paragraph note). Two sittings a week. Each track ends with a capstone lesson that produces something the learner keeps using.

### 1.4 Pathway map infographic (home page and `pathway.mdx`)

New component **`PathwayMap`** (spec in 5.2). Content:

- **Layout**: six horizontal bands, top to bottom: Track 0 to Track 5. Each band has a coloured label pill on the left (track number + name) and its lessons as small numbered circles left to right, joined by a solid line (the in-track sequence). Course capstones are drawn as a larger diamond at the end of their band. Track 5's band has a small bracket under its last four nodes labelled "Data pipelines".
- **Nodes** (47): one per lesson, labelled with the short title from section 3 (for example "Agentic loop", "Context window", "Model family", "Claude apps"). Hover or focus shows the one-line outcome and estimated minutes.
- **Cross-track edges** (dashed, curved), each with a short tooltip saying why:
  - L0.5 Extension map → L1.1 (start of Track 1): "the map you fill in"
  - L0.2 Context window → L1.5 Subagents: "subagents protect context"
  - L0.3 Permissions → L1.4 Hooks: "hooks are the deterministic layer"
  - L0.4 Effort → L1.5 Subagents: "effort and model per subagent"
  - L1.3 Skills → L2.4 MCP server design: "skill + MCP pairing"
  - L1.4 Hooks → L2.7 SDK hooks: "same events, in your process"
  - L1.9 Headless/CI → L2.8 Capstone agent: "run the agent in CI"
  - L1.5 Subagents → L2.7 SDK subagents
  - L2.5 Agent SDK → L3.3 Structured output
  - L3.4 Evals → L3.6 Evaluate your setup; L1.3 Skills → L3.6
  - L0.4 Models and effort → L4.2 Effort and thinking: "the API side and the numbers"
  - L0.2 Context window → L4.4 Where tokens go: "optional early detour"
  - L3.4 Evals → L4.8 Choosing model and effort: "an effort sweep is an eval"
  - L1.5 Subagents → L4.8: "this hub's agent split"
  - L2.5 Agent SDK → L5.4 Managed Agents: "who hosts the loop"
  - L4.5 Prompt caching → L5.9 Cached classification: "caching in a pipeline"
  - L4.6 Batch and rate limits → L5.8 Batch extraction
  - L3.3 Structured output → L5.8 Batch extraction
  - L2.4 MCP server design → L5.6 Connectors: "custom connectors are remote MCP servers"
- **Milestone flags** (small flag icons above nodes): M1 after L1.3, M2 after L1.6, M3 after L1.10, M4 after L2.8, M5 after L3.6, M6 after L4.8, M7 after L5.10.
- **Side rail "Built with this"** (right edge): seven chips for hub artifacts (doc-scout, course-planner, fact-checker, and page-builder subagents; CLAUDE.md; the `/learn-*` and journal skills; the deploy workflow). Each chip draws a faint line to the lessons that use it as a live example (see section 4).
- **Animation sequence**: (1) bands fade in top to bottom; (2) each band's line draws left to right and its nodes pop in, one band at a time (about 400 ms per band); (3) cross-track dashed edges draw last, one at a time, each with its tooltip shown briefly; (4) milestone flags drop in; (5) idle state: a slow pulse travels the recommended route M1 → M7. Pause/play control; clicking a node pauses and opens its detail; Enter on a focused node navigates to the lesson page if it exists.
- **What the learner should notice**: Track 0 is small but everything hangs off it; Tracks 2 and 3 depend on Track 1 features; Track 4 deepens two Track 0 lessons; Track 5's pipeline lessons reuse Tracks 3 and 4. The route is a line with side branches, not a tree of options.
- **Text equivalent**: an ordered list of tracks and lessons with prerequisites, rendered under the SVG.

---

## 2. Tracks and courses

| # | Course slug | Title | One-line outcome | Prerequisites | Hours |
| --- | --- | --- | --- | --- | --- |
| 0 | `foundations` | Foundations: how Claude Code thinks | Explain the loop, the context window, permissions, model and effort, and the extension map well enough to predict Claude Code's behaviour. | Daily Claude Code use | 6 |
| 1 | `claude-code-workflows` | Claude Code workflows | Configure memory, plan mode, skills, hooks, subagents, parallel work, loops, worktrees, and headless runs on purpose, in your own repo. | Track 0 | 18 |
| 2 | `agents-and-mcp` | Agents and MCP for data systems | Build and safely connect an MCP server for a warehouse and catalog, then build Agent SDK agents for data tasks. | Track 1 (L1.3, L1.4, L1.9 at least); Python | 17 |
| 3 | `prompting-and-evals` | Prompting and evaluation | Write structured prompts with reliable structured output, and measure output quality with code-graded and model-graded evals. | Track 1; L2.5 helpful for L3.3 | 11 |
| 4 | `models-tokens-cost` | Models, tokens, and cost | Pick a model and effort level per task with a cost model in mind: tokens, context, caching, batch, rate limits, and prices, in both Claude Code and the API. | Track 0 (L0.2, L0.4); Track 3 (L3.4) for L4.8 | 13 |
| 5 | `claude-platform` | The wider platform | Use the Claude API and SDKs, Managed Agents, and the Claude apps, and put the API to work inside data pipelines. | Track 4 (L4.5, L4.6 for the pipeline lessons); L2.5 for L5.4 | 16 |

Course `index.mdx` pages: use the row above for outcome, prerequisites, and hours, then list the lessons with their one-line outcomes. Add a small `LayerStack` or plain list showing the lesson order.

**Sidebar**: decided. Course groups are listed explicitly in `astro.config.mjs` in track order (the file's comment explains why: `autogenerate` would sort course folders alphabetically). A group is added when its course is first built, by the main session or `/learn-add`/`/learn-build`; page-builder never edits the file. Folder names stay unnumbered (`courses/models-tokens-cost/...`).

---

## 3. Lesson specs

Spec format: header `L<track>.<n> courses/<course>/<lesson> — Title`, then order, time, prerequisites, objectives, concepts, your stack, diagram, exercise, self-check, sources.

---

### Track 0: Foundations (`foundations`)

#### L0.1 `courses/foundations/agentic-loop` — The agentic loop

- **sidebar.order** 1 · **Time** 60 min · **Prereqs** none
- **Description**: See every Claude Code session as one loop of gathering context, taking action, and verifying results, with you able to steer at any point.

**Objectives**
1. Name the three phases of the agentic loop and label each tool call in a real transcript with its phase.
2. Explain what the "agentic harness" is and why the model never touches your files directly.
3. Interrupt and steer a running session in both ways the docs describe (stop vs queue a correction).

**Key concepts**
- **Three phases that blend.** Claude works through *gather context*, *take action*, and *verify results*, using tools throughout. A question may only need context gathering; a bug fix cycles through all three repeatedly. Claude decides each step from what the previous step returned, chaining dozens of actions. (The hub's Start-here diagram now shows the same three phases; planning is the reasoning that happens between tool calls, not a separate phase.)
- **Models reason, tools act, the harness connects them.** Claude Code is the layer around the model that provides the tools and manages what the model sees; the docs call this the *agentic harness*. Every tool result is fed back as new input for the next decision.
- **Five tool categories**: file operations, search, execution (shell, tests, git), web (search and fetch), and code intelligence (type errors, definitions; needs a code-intelligence plugin). There are also orchestration tools (spawn subagents, ask you questions).
- **You are in the loop.** `Esc` stops Claude immediately and cancels the running tool call. Typing a correction and pressing Enter without stopping *queues* it; Claude reads it as soon as the current tool calls finish, within the same turn.
- **Sessions are independent.** Each new session starts with a fresh context window; the conversation is saved as JSONL under `~/.claude/projects/`. Persistence across sessions comes from CLAUDE.md and auto memory (L1.1), not from history.
- **Same loop everywhere**: terminal, desktop, IDE, web, CI, and the Agent SDK all run this loop (L2.5 shows it as a message stream).
- **Delegate, don't dictate**: describe the goal and the relevant area; Claude chooses which files to read and commands to run.

**Your stack**
Prompt: "The `unique` test on `fct_orders.order_id` fails; fix it." A typical run: (1) *gather*: run `dbt test --select fct_orders`, read the failure; (2) *gather*: grep for `fct_orders`, read `models/marts/fct_orders.sql` and its `schema.yml`; (3) *act*: edit the join that fans out on `order_items`; (4) *verify*: `dbt build --select fct_orders+` passes; (5) *verify*: re-read the diff and report.

**Diagram 1 (reuse `LoopDiagram`)**
- Props: `title="The agentic loop"`, `center="Model + tools\n= the harness"`, three steps:
  1. Gather context: "Read files, search, run read-only commands. What is in context is all the model can reason about."
  2. Take action: "Call a tool: edit a file, run dbt, query through MCP, spawn a subagent. Permissions and hooks decide what is allowed."
  3. Verify results: "Read the tool result (test output, a plan diff, a row count) and compare it with the goal. Loop again or finish."
- Notice: the loop has no fixed length; it ends when the goal is met or Claude needs you.

**Diagram 2 (new `SequenceFlow`)**: the dbt walkthrough as lanes.
- Lanes (left to right): You · Claude (model) · Claude Code (harness) · Repo and warehouse.
- Messages, animated one at a time, each tagged with its phase colour:
  1. You → Claude: "unique test on fct_orders fails; fix it"
  2. Claude → Harness: tool call `Bash: dbt test --select fct_orders` (gather)
  3. Harness → Repo: runs command; Repo → Harness: "1 failure: unique_fct_orders_order_id"; Harness → Claude: tool result
  4. Claude → Harness: `Grep fct_orders`, `Read fct_orders.sql`, `Read schema.yml` (gather, shown as three quick arrows)
  5. You → Claude: queued message "the dupes come from order_items" (shown as a parked bubble that is delivered after step 4's calls finish)
  6. Claude → Harness: `Edit fct_orders.sql` (act)
  7. Claude → Harness: `Bash: dbt build --select fct_orders+`; result "PASS" (verify)
  8. Claude → You: summary of change
- Notice: the model only ever *requests* actions; the harness executes them. The queued message lands between tool calls, not mid-command.

**Exercise (your repo)**
1. In your infrastructure repo, give Claude a small, real, low-risk task (fix a lint error, a failing unit test of a Lambda handler, or explain an unclear Terraform module).
2. While it works, queue one clarifying message without pressing `Esc`; on a second run, press `Esc` once mid-command and redirect.
3. Afterwards, list every tool call in a note with its phase (gather / act / verify) and count them. Note where Claude changed course after a tool result.

**Self-check**
1. Q: What are the three phases of the agentic loop, and do they run in a fixed order? A: Gather context, take action, verify results. They blend and repeat; Claude picks the next step from the previous result.
2. Q: What is the agentic harness? A: Claude Code itself: the layer around the model that provides tools and manages the context the model sees. The model requests tool calls; the harness runs them and feeds results back.
3. Q: You type a correction and press Enter while Claude is running tools. What happens? A: It is queued and Claude reads it as soon as the running tool calls finish, within the same turn. `Esc` would instead stop the running call immediately.

**Sources**: https://code.claude.com/docs/en/how-claude-code-works · https://code.claude.com/docs/en/agent-sdk/agent-loop

---

#### L0.2 `courses/foundations/context-window` — The context window

- **sidebar.order** 2 · **Time** 75 min · **Prereqs** L0.1
- **Description**: Know what fills Claude's context before and during a session, what survives compaction, and the five moves that keep it lean.

**Objectives**
1. List what loads into context before the first prompt and read the breakdown from `/context`.
2. Predict which items survive compaction and which are summarized away.
3. Choose between `/clear`, `/compact <focus>`, rewind-summarize, and delegating to a subagent for a given situation.

**Key concepts**
- **Before you type**: the system prompt, CLAUDE.md files (or AGENTS.md), auto memory (first 200 lines or 25 KB of `MEMORY.md`), MCP tool *names* (full schemas are deferred and loaded on demand by tool search), skill *descriptions*, and environment info such as a git status snapshot. Output styles or `--append-system-prompt` text add more.
- **As Claude works**: every file read, search result, command output, and Claude's own messages accumulate. Path-scoped rules load alongside matching files; hook output (for example a formatter) adds a little each time.
- **Subagents keep reads out**: a subagent works in its own window and returns a summary plus a small metadata trailer; its file reads never enter your window (L1.5).
- **Compaction**: near the limit, Claude Code summarizes the conversation automatically. Early detailed instructions can be lost, so persistent rules belong in CLAUDE.md. You can steer: `/compact focus on the API changes`, or a "Compact Instructions" section in CLAUDE.md.
- **What survives compaction** (docs table, show as the diagram's final state): system prompt and output style still apply; project-root CLAUDE.md and unscoped rules and auto memory are re-injected from disk; skill descriptions rebuilt; a fresh git status snapshot; the plan from plan mode re-injected; path-scoped rules and nested CLAUDE.md reload *on demand* (they were summarized away); up to five most recently modified files re-read (files over 5,000 tokens come back as a path reference); invoked skill bodies re-injected, capped at 5,000 tokens each and 25,000 total; background commands and subagents keep running; context that hooks added is summarized; `SessionStart` hooks matching `compact` run again.
- **Five moves**: `/compact <focus>` before a long new task; `/rewind` then *Summarize from here* / *Summarize up to here*; `/autocompact <tokens>` to compact earlier; `/clear` between unrelated tasks (the old session stays resumable); delegate large reads to a subagent.
- **Size vs cost**: current models (Fable models, Sonnet 5 and later, Haiku 5.5, Opus 4.7 and later) use a 1M-token window by default. Running out is rare; *paying* for stale context is not, because every request re-sends the conversation (discounted only while the prompt cache is warm: about an hour on a subscription, five minutes on an API key).
- **Go deeper**: L4.3 (context windows in the API), L4.4 (where tokens go in a Claude Code session; an optional early detour), and L4.5 (prompt caching).

**Your stack**
Surveying 40 dbt models inline reads 40 SQL files into your window and they ride along for the rest of the session. Asking an Explore subagent to survey them returns one short table instead. If you then run `/compact focus on the incremental-model decisions`, your CLAUDE.md conventions (for example "staging models are views, marts are incremental") come back from disk automatically.

**Diagram (new `ContextMeter`)** — use the docs' illustrative numbers, labelled "illustrative (from the Claude Code docs example session)".
- Main meter (horizontal stacked bar, scale 0 to 25k tokens) and a smaller second meter labelled "Subagent's own window".
- Steps:
  1. "Before you type": segments appear in this order: System prompt 4,200 · Auto memory 680 · Environment info 280 · MCP tool names 120 · Skill descriptions 450 · `~/.claude/CLAUDE.md` 320 · Project CLAUDE.md 1,800. Group them as "startup" (one colour).
  2. "First prompt": prompt 45.
  3. "As Claude works": Read `auth.ts` 2,400 · Read `tokens.ts` 1,100 · Rule `api-conventions.md` 380 (path-scoped rule, distinct hatch) · Read `middleware.ts` 1,800 · Read `auth.test.ts` 1,600 · Rule `testing.md` 290 · Search 600 · analysis 800 · Edit 400 · formatter hook 120 · Edit 600 · hook 100 · test output 1,200 · summary 400.
  4. "Follow-up with a subagent": the second meter fills to 9,890; only "follow-up prompt 40 + call 80 + summary 420 + response 1,200" enter the main meter. (Running totals from the docs: 7,895 after step 2, 19,685 after step 3, 21,425 after step 4, 22,225 after step 5.)
  5. "End of session": `!git status` 180 · skill body 620. Readout: 22,225 tokens in use.
  6. "/compact": conversation segments collapse into one "summary 1,725" block; startup segments stay; four file reads and the skill body re-appear; path-scoped rule segments disappear. Readout: 17,095.
- (Optional: map the file names to dbt equivalents in the caption only, but keep the docs' numbers.)
- Notice: the startup layer is paid on every request; the subagent's 9,890 never touched the main meter; compaction keeps startup content and drops path-scoped rules until they are needed again.

**Exercise (your repo)**
1. Start a fresh session in your infrastructure repo and run `/context`. Record each category and which CLAUDE.md and memory files loaded.
2. Ask a question that makes Claude read three large files; run `/context` again.
3. Ask the same kind of question but say "use a subagent and give me a 5-line summary"; compare.
4. Run `/compact focus on <your current decision>` and check what came back.
5. Count the lines of each CLAUDE.md you have (`wc -l`); note any over 200 lines for L1.1.

**Self-check**
1. Q: A path-scoped rule loaded while Claude edited a matching file. After compaction, is it still in context? A: No. It loaded into message history and is summarized away; it reloads on demand when Claude touches a matching file again. Drop `paths:` or move it to root CLAUDE.md if it must always persist.
2. Q: Why does surveying 40 files through a subagent keep your session cheaper? A: The subagent reads them in its own context window; only its summary enters yours, so later requests don't keep re-sending those files.
3. Q: When do you use `/clear` instead of `/compact`? A: When switching to unrelated work: the old history is useless to the next task. `/compact` keeps a summary when the next task builds on the current one.

**Sources**: https://code.claude.com/docs/en/context-window · https://code.claude.com/docs/en/how-claude-code-works · https://code.claude.com/docs/en/best-practices

---

#### L0.3 `courses/foundations/permissions-and-safety` — Tools, permissions, and checkpoints

- **sidebar.order** 3 · **Time** 75 min · **Prereqs** L0.1
- **Description**: Know what Claude may do without asking in each permission mode, how allow/ask/deny rules combine, and what checkpoints can and cannot undo.

**Objectives**
1. Describe each permission mode and cycle through them with `Shift+Tab`.
2. Write allow, ask, and deny rules for a Terraform and dbt repo, and predict the outcome when rules overlap.
3. Explain what checkpoints restore and why remote side effects (an apply, a DDL) need permissions instead.
4. Classify a rule as non-deterministic (Claude decides) or deterministic (Claude Code enforces).

**Key concepts**
- **Permission modes** (config value → what runs without asking):
  - Manual (`default`): reads in working directories and actions needing no approval.
  - Accept edits (`acceptEdits`): reads, file edits, common filesystem commands (`mkdir`, `touch`, `mv`, `cp`).
  - Plan (`plan`): reads (plus classifier-approved commands when auto mode is available); no source edits until you approve a plan (L1.2).
  - Auto (`auto`): everything, with a classifier reviewing actions in the background and blocking risky ones. Current Claude Code starts interactive terminal and VS Code sessions in auto mode by default. It reduces prompts; it does not guarantee safety.
  - Don't ask (`dontAsk`): only pre-approved tools and no-approval actions; anything that would prompt is denied. Not in the `Shift+Tab` cycle; set with `--permission-mode dontAsk`. Good for locked-down CI.
  - Bypass (`bypassPermissions`, also `--dangerously-skip-permissions`): everything; only for isolated containers or VMs. Ask rules still apply.
- **`Shift+Tab` cycle**: from auto, the first press goes to Manual; then Manual → Accept edits → Plan; enabled optional modes come after Plan (bypass, then auto).
- **Rules**: `allow`, `ask`, `deny` lists in settings. Evaluated **deny, then ask, then allow**; first match in that order wins and specificity does not matter: a broad `deny Bash(aws *)` beats a narrow `allow Bash(aws s3 ls)`. Rules from every settings level are merged; a deny at any level cannot be overridden (a user-level deny blocks a project-level allow and vice versa).
- **Rule syntax**: `Bash(git diff *)` (the space before `*` matters: `Bash(git diff*)` would also match `git diff-index`), `Read(./.env)`, `Read(./secrets/**)`, `Edit(/src/**)`, `WebFetch(domain:docs.getdbt.com)`, `mcp__<server>__<tool>`, `Agent(Explore)`. A `Read` deny governs Claude's file tools (and best-effort Grep/Glob); a shell `cat` is a Bash call, so pair sensitive-file denies with a hook or the sandbox.
- **Settings files**: user `~/.claude/settings.json`, project `.claude/settings.json` (shared), local `.claude/settings.local.json` (personal), plus managed settings from an admin. `/permissions` shows the active rules.
- **Checkpoints**: Claude Code snapshots files Claude edits. `Esc` twice (or `/rewind`) restores them. Checkpoints are separate from git, survive resume, and cover only local file edits. Remote effects (a `terraform apply`, a Snowflake `DROP`, a deploy) cannot be checkpointed; control them with modes and rules.
- **Deterministic vs non-deterministic** (best-practices table): your prompt, CLAUDE.md, and skills are read and judged by the model (usually followed, never guaranteed). Hooks, deny rules, the sandbox, and managed settings are enforced by the harness every time. If you keep adding emphasis to a CLAUDE.md line and it still gets missed, it belongs in a hook or a rule.

**Your stack**
`.claude/settings.json` for a Terraform + dbt repo:
- deny: `Bash(terraform apply *)`, `Bash(terraform destroy *)`, `Bash(terraform state rm *)`, `Read(./**/*.tfvars)`, `Read(./.env)`
- ask: `Bash(snowsql *)`, `Bash(dbt run-operation *)`
- allow: `Bash(terraform fmt *)`, `Bash(terraform validate *)`, `Bash(terraform plan *)`, `Bash(dbt build *)`, `Bash(dbt test *)`

Then: what happens with `terraform plan -destroy`? (Allowed by the plan rule; if you want a prompt, add `ask Bash(terraform plan -destroy*)`, which wins over allow because ask is checked first.)

**Diagram 1 (new `DialSelector`, mode variant)**
- Six positions in a ring: Manual, Accept edits, Plan, Auto, Don't ask (drawn outside the ring with a note "not in Shift+Tab cycle"), Bypass (drawn with a warning outline).
- Readout panel per position: "Runs without asking", "Still asks / denied", "Use it for", and the status-bar text (`⏸ manual mode on`, `⏵⏵ accept edits on`, `⏸ plan mode on`, `⏵⏵ auto mode on`, `⏵⏵ don't ask on`, `⏵⏵ bypass permissions on`).
- Animation: a `Shift+Tab` key cap pulses and the selector moves Auto → Manual → Accept edits → Plan → (Bypass, if enabled) → Auto.
- Notice: modes change who decides (you, a classifier, or a fixed list); they do not change what is reversible.

**Diagram 2 (new `LayerStack`, gate variant)**: rule evaluation.
- Three horizontal gates top to bottom: **deny**, **ask**, **allow**, then a final "fallback: permission mode" layer.
- Animate three tool calls dropping from the top: (a) `terraform apply -auto-approve` → stopped at deny (red); (b) `snowsql -q "select 1"` → passes deny, stopped at ask → "prompt you"; (c) `dbt test --select fct_orders` → passes deny and ask, caught by allow (green). A fourth, `python scripts/check.py`, falls through to the mode layer.
- Notice: order, not specificity, decides; an allow can never carve an exception out of a deny.

**Exercise (your repo)**
1. Run `/permissions` and list your current rules and where each comes from.
2. Add one deny, one ask, and one allow rule that fit your repo (if you already have them, add a test case for each) and verify each by asking Claude to perform the action in a scratch branch.
3. Make one edit with Claude, then rewind it with `Esc Esc` and confirm the file is restored and git shows no change.
4. Pick one CLAUDE.md instruction that matters every time and decide whether it should become a rule or hook (you implement it in L1.4).

**Self-check**
1. Q: You have `allow Bash(aws s3 ls)` and `deny Bash(aws *)`. Can Claude run `aws s3 ls`? A: No. Deny is checked first and the first match wins regardless of specificity.
2. Q: Claude ran a `CREATE OR REPLACE TABLE` in Snowflake by mistake. Can `/rewind` undo it? A: No. Checkpoints cover local file edits only; remote side effects need permission rules or modes to prevent them.
3. Q: Which mode would you use for a locked-down CI job that should never wait for approval? A: `dontAsk` (pre-approved tools run, anything that would prompt is denied), usually combined with explicit allow rules.

**Sources**: https://code.claude.com/docs/en/permission-modes · https://code.claude.com/docs/en/permissions · https://code.claude.com/docs/en/how-claude-code-works · https://code.claude.com/docs/en/best-practices

---

#### L0.4 `courses/foundations/models-and-effort` — Models and effort levels

- **sidebar.order** 4 · **Time** 60 min · **Prereqs** L0.1
- **Description**: Pick a model and an effort level per task, know which setting wins when several are set, and use `ultrathink` for a single hard turn.

**Objectives**
1. Name the model aliases and what they resolve to on the Anthropic API.
2. Choose an effort level for three different data tasks and justify it.
3. Predict the effective effort level when an environment variable, `/effort`, a flag, and settings disagree.
4. Set model and effort per subagent or skill in frontmatter.

**Key concepts**
- **Aliases**: `default`, `best` (= `opus`), `opus` → Claude Opus 5.5, `sonnet` → Claude Sonnet 5.5, `haiku` → Claude Haiku 5.5, `fable` → Claude Fable 5.2 (for the hardest, longest-running work; never an account default), `opusplan` (Opus in plan mode, Sonnet for execution), and `[1m]` variants. The default model is Opus 5.5 on most API and subscription accounts. Switch with `/model` or `claude --model <name>`; pin a full ID like `claude-opus-5-5`.
- **Effort levels**: `low`, `medium`, `high`, `xhigh`, `max` on the current models. In Claude Code, Fable 5.2, Opus 5.5, Sonnet 5.5, and Haiku 5.5 default to `medium`. (The raw Claude API has its own defaults: `high` for Fable 5.2 and Sonnet 5.5, `medium` for Opus 5.5 and Haiku 5.5. Mention this in a note so the learner doesn't conflate the two; L4.2 covers the API side in depth.)
- **When to move it** (best practices): raise to `high`/`xhigh` when correctness depends on easy-to-miss cases (a bug in code you didn't write, a flaky test, a schema change where every reader of the old shape must be found); lower to `low` for fast back-and-forth you review anyway (brainstorm, first sketch, small rename); keep `max` for hard problems Claude works on alone; on ordinary tasks it tends to overthink.
- **Precedence (highest first)**: `CLAUDE_CODE_EFFORT_LEVEL` env var → a level picked in the session (`/effort`, the `/model` picker) → `--effort` flag → settings (`effortLevel`, per-model `modelSettings`; neither accepts `max`) → the model's default. `effort` in a skill's or subagent's frontmatter overrides the level only while that skill or subagent runs.
- **`ultrathink`**: put the keyword anywhere in one prompt to request deeper reasoning for that turn without changing the session setting (in the terminal, VS Code, and desktop it can raise that turn to `xhigh`). Phrases like "think hard" are not recognized. Thinking cannot be turned off on Opus 5.5, Sonnet 5.5, Haiku 5.5, or Fable models; effort is the control.
- **Subagents don't make answers smarter**: by default they run the same model (or a smaller one); you get parallelism or a fresh reviewer, not more intelligence. Use `model: haiku` for simple jobs like collecting files that import a module.
- **`/effort ultracode`** turns on automatic dynamic workflows for the session (L1.7); it is a different switch from the level itself.

**Your stack and the hub**
- Rename a column across 12 staging models you will review anyway → `low`.
- Change a column's type in a source table and find every reader (dbt refs, Airflow SQL, a Spark job, a Snowflake view) → `high` or `xhigh`.
- One tricky question in a routine session ("will this clustering key help this query pattern?") → add `ultrathink` to that prompt only.
- **Live example (this hub)**: four agents in `.claude/agents/` set model and effort in frontmatter: `doc-scout` (`sonnet`, `medium`: gathering facts from docs is reading, not reasoning), `course-planner` and `fact-checker` (`opus`, `high`: judging and planning), `page-builder` (`opus`, `medium`: building from a complete spec is well scoped). Quote the four frontmatter blocks and the hub CLAUDE.md's "Why this split" section. L4.8 returns to this split with costs.
- **Go deeper**: L4.2 (effort and thinking in the API vs Claude Code) and L4.8 (choosing model and effort per task) build on this lesson.

**Diagram 1 (new `DialSelector`, slider variant)**
- Five stops: low, medium (marked "Claude Code default for current models"), high, xhigh, max.
- Readout per stop: "Good for" (one data example each, from above), and three qualitative bars labelled "illustrative": reasoning depth, latency, tokens. Bars grow left to right; `max` shows a small "may overthink ordinary tasks" note.
- Animation: the knob slides low → max and back to medium; then an `ultrathink` chip flies onto one prompt bubble and that single bubble glows `xhigh` while the knob stays at medium.
- Notice: effort is a dial per task, and `ultrathink` is a one-turn boost.

**Diagram 2 (`LayerStack`, precedence variant)**
- Five layers top to bottom: env var `CLAUDE_CODE_EFFORT_LEVEL` · session (`/effort`) · `--effort` flag · settings (`effortLevel`) · model default (medium). Side tab: "skill/subagent frontmatter: applies only while it runs".
- Animation: scenario chips set some layers (settings = high, flag = low, nothing in session, env unset). A ball drops from the top and stops at the first layer that has a value (flag = low). Second scenario: env = xhigh is set and the ball stops at the top.
- Notice: the first set layer wins, so an exported env var silently overrides everything you pick in the session.

**Exercise (your repo)**
1. Pick a search-heavy task (for example "find every place that reads the `REGION` variable or output in this repo"). Run it in two fresh sessions (or `/branch`) at `/effort low` and `/effort high`. Compare tool calls, time, and the answer's completeness.
2. Create a tiny subagent `.claude/agents/file-lister.md` with `model: haiku`, `effort: low`, `tools: Read, Grep, Glob`, and use it for the same search. Compare.
3. Check `echo $CLAUDE_CODE_EFFORT_LEVEL` and your settings for `effortLevel` so you know your real baseline.

**Self-check**
1. Q: You set `effortLevel: "high"` in settings and launch with `--effort low`. What runs? A: `low`. The flag is above settings in precedence (unless the env var or an in-session `/effort` choice is set).
2. Q: Why does the hub run the planner at high effort and the page builder at medium? A: Planning needs research and judgment where missed details are costly; building from a complete spec is well scoped, so medium is enough and cheaper.
3. Q: How do you get deeper reasoning for one question without changing the session? A: Include `ultrathink` in that prompt.

**Sources**: https://code.claude.com/docs/en/model-config · https://code.claude.com/docs/en/best-practices · https://code.claude.com/docs/en/sub-agents · https://platform.claude.com/docs/en/about-claude/models/overview

---

#### L0.5 `courses/foundations/extension-map` — The extension map

- **sidebar.order** 5 · **Time** 60 min · **Prereqs** L0.1 to L0.4
- **Description**: Place CLAUDE.md, rules, skills, subagents, hooks, MCP, workflows, and plugins on one map, and know which to reach for when.

**Objectives**
1. Explain where each extension plugs into the loop, when it loads, and what it costs in context.
2. Choose the right extension for five described situations.
3. Map your existing `.claude/` setup onto the extension layer and spot misplacements.

**Key concepts**
- **The layer on top of the loop**: CLAUDE.md (persistent context every session), output styles (role, tone, format), skills (on-demand knowledge and invocable workflows), code intelligence (language server), MCP (external services and data), subagents (isolated loops that return summaries), dynamic workflows (a script running many subagents), cross-session messaging, hooks (a script, HTTP call, MCP tool call, prompt, or subagent fired on lifecycle events), and plugins (packaging for all of these).
- **Context cost** (docs table): CLAUDE.md full content every request; skills descriptions every request, body on use; MCP tool names at start, schemas on demand; subagents isolated; hooks zero unless they return output.
- **Triggers to add each** (docs "build your setup over time"): a convention Claude gets wrong twice → CLAUDE.md; same starting prompt typed again and again → user-invocable skill; same playbook pasted three times → skill; copying data from a browser tab Claude can't see → MCP server; a side task floods the conversation → subagent; something must happen every time → hook; a second repo needs the same setup → plugin.
- **Similar-feature distinctions**: skill vs subagent (content loaded into your context vs isolated worker); CLAUDE.md vs skill (always vs on demand); CLAUDE.md vs `.claude/rules/` (rules can be path-scoped); hook vs skill (deterministic vs judged; "put guardrails in hooks"); MCP vs skill (connection vs knowledge of how to use it; they pair well).
- **Layering**: CLAUDE.md files are additive; skills and subagents override by name; MCP servers override by name (local > project > user); hooks from every source merge and all fire.

**Your stack**
A data team's setup on one map: CLAUDE.md (dbt commands, naming conventions); `.claude/rules/dbt-marts.md` with `paths: models/marts/**`; skill `/backfill-runbook` (side effects, so user-only); MCP server for the warehouse catalog (read-only); hook blocking `*.tfvars` from being staged; subagent `model-auditor` on Haiku; all packaged as a plugin for the team's other dbt repos.

**Diagram (`LayerStack`, map variant)**
- Bottom layer "Model (Claude Opus 5.5)"; middle "Harness: built-in tools, permissions, context management"; top layer split into four labelled groups of tiles: **Always on** (CLAUDE.md, rules, output style), **On demand** (skills, MCP tools, subagents, dynamic workflows), **On events** (hooks), **Packaging** (plugins, drawn as a dashed box wrapping the others).
- Each tile has two badges: "loads: session start / on use / on event" and "context cost: every request / low / isolated / zero". Tiles are colour-coded: model decides (blue) vs harness enforces (amber) — hooks amber; skills/CLAUDE.md blue; MCP tools neutral.
- Animation: tiles light up one group at a time with their badges; then a scenario strip runs five situations (from the triggers list) and the matching tile pulses for each.
- Notice: only the amber tiles are guarantees.

**Second visual (new `ComparisonMatrix`)**: the "trigger → add" table with rows highlighted one by one in sync with the scenario strip (or as a standalone filterable matrix).

**Exercise (your repo)**
1. List everything under `.claude/` and `~/.claude/` (CLAUDE.md, rules, skills, agents, hooks in settings, MCP servers) and place each on a copy of the map.
2. Mark two CLAUDE.md lines that are really guardrails (candidates for hooks or deny rules) and one hook that is only a preference (candidate for deletion).
3. Run `/context` and note the skill-description cost; run `/doctor prompt-audit` **[VERIFY command name at build time]** to have Claude look for outdated or conflicting instructions.

**Self-check**
1. Q: You want `terraform fmt` to run after every edit to a `.tf` file. Which extension? A: A `PostToolUse` hook; it must happen every time without Claude deciding.
2. Q: Your team's 300-line warehouse style guide is needed only when writing SQL. Where should it live? A: A skill (or path-scoped rules), not CLAUDE.md, so it loads only when relevant.
3. Q: An MCP server gives Claude warehouse access. What adds the knowledge of your schema conventions? A: A skill paired with the MCP server (MCP provides the connection; the skill teaches how to use it well).

**Sources**: https://code.claude.com/docs/en/features-overview · https://code.claude.com/docs/en/best-practices · https://code.claude.com/docs/en/context-window

---

### Track 1: Claude Code workflows (`claude-code-workflows`)

#### L1.1 `courses/claude-code-workflows/claude-md-and-memory` — CLAUDE.md, rules, and auto memory

- **sidebar.order** 1 · **Time** 90 min · **Prereqs** L0.2, L0.5
- **Description**: Control exactly which instructions load, when, and from where, and keep them short enough to be followed.

**Objectives**
1. Name the four CLAUDE.md scopes and the order files are concatenated in.
2. Use `@path` imports and path-scoped rules correctly, including their context cost.
3. Explain when Claude Code reads AGENTS.md and how to make sure it does.
4. Inspect and clean auto memory.

**Key concepts**
- **Scopes**: managed policy (OS-specific path, for example `C:\Program Files\ClaudeCode\CLAUDE.md` on Windows), user `~/.claude/CLAUDE.md`, project `./CLAUDE.md` or `./.claude/CLAUDE.md` (shared via git), local `./CLAUDE.local.md` (personal; add to `.gitignore`).
- **Loading**: CLAUDE.md and CLAUDE.local.md files in the working directory and every directory above load at launch and are *concatenated*, not overridden, ordered from filesystem root down to the working directory; within a directory, CLAUDE.local.md comes after CLAUDE.md. Files in subdirectories load on demand when Claude works there. Conflicting instructions may be resolved arbitrarily, so remove contradictions.
- **Size**: target under 200 lines per file; longer files cost context on every request and reduce adherence.
- **Imports**: `@path/to/file` expands the file into context alongside the importer; relative paths resolve from the importing file; recursion up to four hops; imports inside code spans or fences are ignored (write `` `@README` `` to mention without importing). Imports organize but do not reduce cost. External imports (outside the project) trigger a one-time approval dialog.
- **`.claude/rules/`**: one topic per `.md` file, discovered recursively. With `paths:` frontmatter (globs), a rule loads only when Claude reads, writes, or edits a matching file, and is summarized away at compaction. Personal rules in `~/.claude/rules/` apply to every project.
- **AGENTS.md**: Claude Code reads `AGENTS.md` as project instructions only when there is **no** CLAUDE.md, `.claude/CLAUDE.md`, or CLAUDE.local.md in the working directory or above (user and managed CLAUDE.md and `.claude/rules/` don't count). If a CLAUDE.md exists, it alone loads, unless it imports `@AGENTS.md` or you change the "Project instructions" setting to `claude-md-and-agents-md`. A markdown *link* to AGENTS.md is not an import.
- **Auto memory**: notes Claude writes itself (preferences, corrections, context it can't derive), per repository and shared across worktrees. The first 200 lines or 25 KB of `MEMORY.md` load each session. "Remember X" saves to auto memory; "add this to CLAUDE.md" edits CLAUDE.md. Toggle and browse with `/memory` (saves `autoMemoryEnabled` in user settings). Files are plain markdown you can edit.
- **Tools**: `/init` drafts a CLAUDE.md (or suggests improvements to an existing one); `/memory` lists loaded files; `claudeMdExcludes` skips ancestor files in monorepos; the `InstructionsLoaded` hook fires whenever a CLAUDE.md or rule loads (useful for debugging).

**Your stack and the hub**
- In a repo with `models/marts/` and `lambdas/`, keep root CLAUDE.md to commands and conventions; put Lambda Python rules in `.claude/rules/lambda-python.md` with `paths: ["lambdas/**/*.py"]` and dbt mart rules in `.claude/rules/dbt-marts.md` with `paths: ["models/marts/**"]`.
- **Live example (this hub, a before/after)**: the hub has both `CLAUDE.md` and `AGENTS.md`. The first version of its CLAUDE.md said "Read [AGENTS.md](AGENTS.md) first" as a markdown link; because a CLAUDE.md exists, Claude Code did not load AGENTS.md automatically. The current CLAUDE.md starts with `@AGENTS.md`, an import, plus a one-line note explaining why ("a plain link would not load them"). Show both versions side by side (`SplitCompare` is optional here; two code blocks are enough) and link the Build journal entry that records the change.

**Diagram (new `FileTree`)**
- Tree: `~/.claude/CLAUDE.md`, `~/.claude/projects/<repo>/memory/MEMORY.md`, `repo/CLAUDE.md`, `repo/CLAUDE.local.md`, `repo/AGENTS.md`, `repo/.claude/rules/dbt-marts.md` (badge `paths: models/marts/**`), `repo/models/marts/CLAUDE.md`, `repo/models/marts/fct_orders.sql`, `repo/lambdas/handler.py`.
- Steps:
  1. "Launch at repo root": highlight in load order with numbered badges: user CLAUDE.md (1), repo CLAUDE.md (2), CLAUDE.local.md (3, "appended after"), MEMORY.md (4, "first 200 lines / 25 KB"). AGENTS.md greys out with a tag "skipped: a CLAUDE.md exists".
  2. "Claude opens `fct_orders.sql`": nested `models/marts/CLAUDE.md` and `dbt-marts.md` light up with tag "loaded on demand".
  3. "`/compact`": on-demand items fade with tag "summarized"; startup items flash "re-injected from disk".
  4. "Switch: CLAUDE.md contains `@AGENTS.md`": AGENTS.md lights up as part of step 2's root group.
- Notice: concatenation order (root first, closest last); on-demand files don't persist through compaction; a link is not an import.

**Exercise (your repo)**
1. Run `/memory` and list which instruction files loaded. Count lines in each CLAUDE.md.
2. Move one directory-specific block from CLAUDE.md into `.claude/rules/<topic>.md` with `paths:`; open a matching file and confirm it loads (the `InstructionsLoaded` hook or `/context`).
3. If your CLAUDE.md *links* AGENTS.md, decide whether to switch to `@AGENTS.md` (check both files for contradictions first).
4. Open your auto memory files; delete or correct one stale entry.

**Self-check**
1. Q: A repo has both CLAUDE.md and AGENTS.md, and CLAUDE.md doesn't import AGENTS.md. What loads by default? A: Only the CLAUDE.md files.
2. Q: Does splitting a long CLAUDE.md into `@imports` reduce its context cost? A: No. Imported files load together with the importer. Path-scoped rules or skills reduce cost.
3. Q: Where does "remember that the dbt CI target is `ci`" get saved? A: In auto memory (`MEMORY.md` for this repo), not CLAUDE.md, unless you ask Claude to add it to CLAUDE.md.

**Sources**: https://code.claude.com/docs/en/memory · https://code.claude.com/docs/en/context-window · https://code.claude.com/docs/en/features-overview · https://code.claude.com/docs/en/hooks-guide

---

#### L1.2 `courses/claude-code-workflows/plan-mode` — Plan mode

- **sidebar.order** 2 · **Time** 75 min · **Prereqs** L0.3
- **Description**: Make Claude explore and propose before it edits, review and edit the plan, and choose how execution is approved.

**Objectives**
1. Enter plan mode three ways and leave it without accidentally approving.
2. Write a planning prompt that forces verification steps into the plan.
3. Choose between the three approval options and edit a plan with `Ctrl+G`.

**Key concepts**
- **What plan mode does**: Claude reads files and runs shell commands to explore, then writes a plan; it does not edit your source. Edits stay blocked until you approve.
- **Entering**: `Shift+Tab` to Plan, prefix one prompt with `/plan`, or start with `claude --permission-mode plan`.
- **Leaving without approving**: with no prompt open, `Shift+Tab`. At the approval prompt press `Esc` first, because `Shift+Tab` there *approves* the plan.
- **Approval options**: *Yes, and use auto mode*; *Yes, manually approve edits*; *No, keep planning*. `Ctrl+G` opens the plan in your editor before Claude proceeds.
- **Around it**: the built-in read-only **Plan** subagent does research during plan mode; the plan is re-injected after compaction (L0.2); accepting a plan gives the session a title based on the plan (L1.6); the `opusplan` alias plans on Opus and executes on Sonnet (L0.4).
- **When to plan**: multi-file changes, unfamiliar code, and anything with remote consequences (state moves, IAM). For a one-line obvious fix, planning costs more than it saves.

**Your stack**
Refactor a Terraform root module so an S3 bucket and its policy move into a child module without recreating anything. Plan-mode prompt: "Plan moving `aws_s3_bucket.raw` and its policy into `modules/raw_bucket`. Include `moved` blocks, the exact files to change, and the verification: `terraform plan` must show 0 to add, 0 to change, 0 to destroy. Do not run apply." The plan should list the `moved` blocks and the expected plan output; you edit it with `Ctrl+G` to add "also run `terraform validate`".

**Diagram (`SequenceFlow` with a mode band)**
- Lanes: You · Claude · Plan subagent · Repo. A coloured band across the top shows the permission mode over time: "plan" (grey) until approval, then "manual" (or "auto").
- Messages: You → Claude "/plan move the bucket into a module…" · Claude → Repo: Read `main.tf`, Grep `aws_s3_bucket.raw` · Claude → Plan subagent: "find every reference" · Plan subagent → Claude: summary · Claude → Repo: `terraform plan` (read-only exploration) · Claude → You: plan document (rendered as a card with steps and a "Verification" section) · You: `Ctrl+G` edit (card updates) · You → Claude: approval menu with three options; "Yes, manually approve edits" highlighted · band switches · Claude → Repo: Edit files (each edit shows an approval tick) · Claude → Repo: `terraform plan` → "0 to add, 0 to change, 0 to destroy".
- A warning callout on the approval step: "Shift+Tab here approves; press Esc to back out."
- Notice: nothing edits source while the band is grey; verification was written into the plan before any change.

**Exercise (your repo)**
1. Choose a real multi-file change you were going to make anyway.
2. Start with `claude --permission-mode plan`; require a "Verification" section with exact commands.
3. Edit the plan with `Ctrl+G` (add or remove one step), then approve with *manually approve edits*.
4. After it finishes, compare the plan with the actual diff and note one thing the plan missed.

**Self-check**
1. Q: You are at the plan approval prompt and want to keep planning. Which key do you avoid? A: `Shift+Tab`, which approves; press `Esc`, or choose *No, keep planning*.
2. Q: Can Claude run shell commands in plan mode? A: Yes, to explore (for example a read-only `terraform plan`); it cannot edit your source until you approve.
3. Q: After compaction, is the plan lost? A: No. The plan Claude wrote in plan mode is re-injected from disk.

**Sources**: https://code.claude.com/docs/en/permission-modes · https://code.claude.com/docs/en/context-window · https://code.claude.com/docs/en/model-config · https://code.claude.com/docs/en/sessions

---

#### L1.3 `courses/claude-code-workflows/skills` — Skills

- **sidebar.order** 3 · **Time** 120 min · **Prereqs** L0.5, L1.1
- **Description**: Write skills that load only when needed, take arguments, inject live context, and are invoked by the right party (you, Claude, or both).

**Objectives**
1. Lay out a skill directory and write correct frontmatter.
2. Control invocation with `disable-model-invocation` and `user-invocable`.
3. Use `$ARGUMENTS`/`$0` substitution and `` !`command` `` injection.
4. Run a skill in a subagent with `context: fork`, and explain progressive disclosure.

**Key concepts**
- **Shape**: a directory with `SKILL.md` (YAML frontmatter between `---` on the first line, then Markdown instructions) plus optional supporting files (`reference.md` loaded only when SKILL.md points to it; `scripts/` executed, not loaded). Keep SKILL.md under 500 lines.
- **Locations and precedence**: enterprise (managed), personal `~/.claude/skills/<name>/SKILL.md`, project `.claude/skills/<name>/SKILL.md`, nested `<subdir>/.claude/skills/`, plugin `<plugin>/skills/` (invoked as `/plugin-name:skill-name`). On name clashes enterprise > personal > project. Old `.claude/commands/*.md` files still work as skills; a skill wins over a command with the same name.
- **Frontmatter** (all optional; `description` recommended): `name`, `description`, `when_to_use`, `argument-hint`, `arguments`, `disable-model-invocation`, `user-invocable`, `allowed-tools`, `disallowed-tools`, `model`, `effort`, `context: fork`, `agent`, `background`, `hooks`, `paths`, `shell`.
- **Who invokes**: default: the description sits in context and Claude may load the skill when relevant, and you can type `/name`. `disable-model-invocation: true`: only you; the description is *not* in context (use for side effects like deploys or backfills). `user-invocable: false`: only Claude; hidden from the `/` menu.
- **Arguments**: `$ARGUMENTS`, positional `$0`, `$1` (0-based), named `$name` from `arguments`; `${CLAUDE_SKILL_DIR}`, `${CLAUDE_PROJECT_DIR}`, `${CLAUDE_SESSION_ID}`. If no placeholder exists, Claude Code appends `ARGUMENTS: <value>`.
- **Dynamic context**: `` !`git diff HEAD` `` runs *before* Claude sees the skill and its output replaces the placeholder; a fenced block opened with ` ```! ` runs multi-line commands; if any command fails, the invocation aborts.
- **Progressive disclosure**: descriptions are always listed (unused skills still cost a little; `/skill-doctor` reports which to disable), the body loads on invocation and stays for later turns, supporting files load only when needed. After compaction, the first 5,000 tokens of each invoked skill are re-attached within a 25,000-token budget, so put the important instructions first.
- **`allowed-tools`** pre-approves tools only for the invoking turn (grants expire at your next message). **`context: fork`** (+ `agent`) runs the skill in a subagent so its work stays out of your context.
- **Bundled skills** exist too, for example `/loop`, `/batch`, `/code-review`, `/debug`.

**Your stack and the hub**
- `/dbt-model-review` (project skill): `argument-hint: [model]`, body starts with `` !`dbt ls --select $0+ --resource-type model` `` to inject downstream models, then a review checklist (grain, tests on keys, incremental predicate, docs).
- `/backfill` runbook with `disable-model-invocation: true` and `allowed-tools: Bash(airflow dags backfill *)` so only you can start it.
- **Live example (this hub)**: `.claude/skills/journal/SKILL.md`. Show its frontmatter (name + description, no `disable-model-invocation`), so Claude may invoke it on its own at session end, which matches its description "Run at the end of every session that changed the repository". Point out a possible improvement as an exercise idea, not a change: its step 1 tells Claude to run `git status`; a `` !`git status --short` `` line would inject that output before Claude starts.
- **Live example (this hub), invocation control**: the hub's `/learn-add`, `/learn-build`, `/learn-review`, and `/learn-publish` skills set `disable-model-invocation: true` (they spend tokens or publish, so only the user starts them) and use `argument-hint` (for example `<topic> [plan only]`); `/learn-next` and `/journal` leave it off so Claude may run them when the learner says they finished a lesson or a session ends. Quote two of the frontmatter blocks as the "who invokes" example.

**Diagram 1 (`LayerStack`, reveal variant)**: three tiers of progressive disclosure.
- Tier 1 "Description" (always in context, small), Tier 2 "SKILL.md body" (on invocation), Tier 3 "Supporting files and scripts" (on demand; scripts run, output only).
- Animation: session start: five skill descriptions slide into a mini `ContextMeter` as thin slivers. You type `/dbt-model-review fct_orders`. A shell icon runs `` !`dbt ls …` `` and its output (three model names) is spliced into the body *before* the body drops into the meter. Claude later opens `reference.md` (tier 3) only after a question about incremental models. Final step "compaction": the body block shrinks to its first 5,000 tokens.
- Notice: what loads when; injected commands run before the model sees anything.

**Diagram 2 (`ComparisonMatrix`)**: invocation control.
- Rows: default, `disable-model-invocation: true`, `user-invocable: false`. Columns: "You can type /name", "Claude can invoke", "Description in context", "Use for". Animate a highlight down each row.

**Exercise (your repo)**
1. Write a project skill `/pr-risk` that injects `` !`git diff main...HEAD --stat` `` and `` !`git diff main...HEAD -- '*.tf'` `` and asks for a risk summary in a fixed format. Set `disable-model-invocation: true` and `allowed-tools: Bash(git diff *)`.
2. Invoke it on a branch. Then remove `disable-model-invocation`, start a new session, and phrase a request naturally; see whether Claude picks it up.
3. Move a long checklist into `reference.md` and reference it from SKILL.md; confirm with `/context` that it loads only when needed.

**Self-check**
1. Q: Which setting keeps a deploy skill's description out of context and stops Claude from running it on its own? A: `disable-model-invocation: true`.
2. Q: When does `` !`dbt ls --select $0+` `` run? A: When the skill is invoked, before Claude sees the content; its output replaces the placeholder. If it fails, the invocation aborts.
3. Q: After compaction, what part of a long invoked skill survives? A: Its first 5,000 tokens (within a 25,000-token total across invoked skills), so important instructions go at the top.

**Sources**: https://code.claude.com/docs/en/skills · https://code.claude.com/docs/en/features-overview · https://code.claude.com/docs/en/context-window

---

#### L1.4 `courses/claude-code-workflows/hooks` — Hooks

- **sidebar.order** 4 · **Time** 120 min · **Prereqs** L0.3, L1.3
- **Description**: Enforce rules and automate steps at exact lifecycle points, with blocking that holds in every permission mode.

**Objectives**
1. Place the main hook events on the session timeline and say which can block.
2. Write a `PreToolUse` hook that blocks with exit code 2 and one that denies with JSON.
3. Write a `PostToolUse` formatter and a `Stop` hook that enforces a check.
4. Debug a hook that silently does nothing.

**Key concepts**
- **What hooks are**: user-defined handlers Claude Code runs at lifecycle points, so certain actions *always* happen. Configured in a settings file under `hooks` → event → matcher group → handlers. Handler types: `command` (shell; most common), `http` (POST event data), `mcp_tool` (call an MCP tool), `prompt` (single-turn model evaluation), `agent` (multi-turn verification with tools; experimental).
- **Events to know** (full list on the reference page): `SessionStart` (source `startup`, `resume`, `clear`, `compact`, `fork`), `UserPromptSubmit`, `PreToolUse` (can block), `PermissionRequest`, `PermissionDenied`, `PostToolUse`, `PostToolUseFailure`, `PostToolBatch`, `Notification`, `SubagentStart`/`SubagentStop`, `Stop`, `StopFailure`, `PreCompact`/`PostCompact`, `InstructionsLoaded`, `ConfigChange`, `CwdChanged`, `FileChanged`, `WorktreeCreate`/`WorktreeRemove`, `TaskCreated`/`TaskCompleted`, `TeammateIdle`, `Elicitation`, `SessionEnd`, and others.
- **Input**: JSON on stdin (for tool events, `tool_name`, `tool_input` such as `tool_input.file_path` or `tool_input.command`, plus `cwd`, `transcript_path`). Matching hooks for an event run in parallel. `$CLAUDE_PROJECT_DIR` points at the project root.
- **Outcomes**: exit 0 = no objection (for `PreToolUse`, the call still goes through the normal permission flow; exit 0 does not approve). Exit 2 = block; stderr becomes feedback (Claude reads it and adjusts) for events that can block. JSON output gives finer control: for `PreToolUse`, `hookSpecificOutput.permissionDecision` = `"deny"` / `"allow"` / `"ask"` with `permissionDecisionReason`; `PostToolUse` and `Stop` use top-level `decision: "block"`; `UserPromptSubmit` adds context via `hookSpecificOutput.additionalContext`.
- **Guarantee**: a hook's `"deny"` blocks the tool even in `bypassPermissions` or `dontAsk`; `PreToolUse` fires before any permission-mode check. A hook's `"allow"` cannot loosen deny or ask rules.
- **Pitfall**: fields at the wrong level (for example `permissionDecision` outside `hookSpecificOutput`) are silently ignored; start `claude --debug` and look for "Hook JSON output had unrecognized keys".
- **Where they live**: user, project, or local settings, plugin `hooks/hooks.json`, and skill or subagent frontmatter. Hooks from all sources merge. `/hooks` opens the hooks browser.
- **Stop hooks as quality gates**: a `Stop` hook can run a check when Claude finishes and block to make it keep working; `/goal` (L1.8) is a session-scoped prompt-based Stop hook.

**Your stack and the hub**
- `PreToolUse` (matcher `Bash`): block any `git add` or `git commit` that would stage `*.tfvars`, `*.tfstate`, `*.tfplan`, or `backend.hcl`; exit 2 with "Terraform variables, state, and plans must never be committed."
- `PreToolUse` (matcher `Edit|Write`): deny edits to `*.tfvars` with JSON `permissionDecision: "deny"`.
- `PostToolUse` (matcher `Edit|Write`): run `terraform fmt` on `.tf` files and `ruff format` on `.py` files from `tool_input.file_path`.
- `SessionStart` matching `compact`: echo the current dbt target and active branch back into context.
- `Stop`: run `dbt parse` (fast) and block if it fails.
- **Live example (this hub)**: the hub's CLAUDE.md says "Push only when the user runs `/learn-publish` or explicitly says to push." That is a request the model follows, not a guarantee. An `ask` permission rule on `Bash(git push *)` or a `PreToolUse` hook would enforce it. Use this as the "request vs enforcement" example (re-read CLAUDE.md for the exact wording before quoting); do not change the hub's settings from the page.

**Diagram (new `Timeline`, lifecycle variant)**
- One horizontal session lane with event markers in order: SessionStart → UserPromptSubmit → PreToolUse → (PermissionRequest) → tool runs → PostToolUse / PostToolUseFailure → … → Stop → PreCompact → PostCompact → SessionEnd. Blockable events have a shield icon.
- Run 1 "blocked": a token labelled `Bash: git add terraform.tfvars` travels; at PreToolUse a hook box shows `exit 2`; the token turns red and stops; a stderr bubble ("tfvars must never be committed") flows back to Claude; Claude's next token is `git add main.tf variables.tf` and passes.
- Run 2 "format": token `Edit modules/s3/main.tf` passes PreToolUse, the tool runs, PostToolUse box runs `terraform fmt` and a tiny "+120 tokens of hook output" chip enters context.
- Run 3 "gate": at Stop, hook runs `dbt parse` → fails → `decision: block` loops Claude back for another turn.
- Notice: PreToolUse runs before the permission check (so it holds in every mode); PostToolUse cannot un-run a tool; hook output costs context only when returned.

**Exercise (your repo)**
1. Write `.claude/hooks/block_secret_staging.py` (Python, since you work on Windows) that reads the JSON from stdin, inspects `tool_input.command`, and exits 2 with a reason when a staged path matches your secret patterns. Register it under `PreToolUse` with matcher `Bash` in `.claude/settings.json`. **[VERIFY at build time: the exact command string for invoking a Python hook script on Windows; the docs examples use `"$CLAUDE_PROJECT_DIR"/.claude/hooks/<script>`]**
2. In a scratch branch, ask Claude to `git add` a dummy `test.tfvars`; confirm the block and that Claude reads the reason.
3. Add a `PostToolUse` formatter; then a `Stop` hook running your fastest check.
4. Break the JSON on purpose (put `permissionDecision` at top level) and find the problem with `claude --debug`.

**Self-check**
1. Q: Your `PreToolUse` hook exits 0. Is the tool call approved? A: No. Exit 0 means no objection; the call still goes through the normal permission flow.
2. Q: Does a hook's `"deny"` hold in `bypassPermissions` mode? A: Yes. `PreToolUse` fires before any permission-mode check, and a deny blocks in every mode.
3. Q: Your hook returns `{"permissionDecision": "deny"}` and nothing happens. Why? A: The field must be inside `hookSpecificOutput`; misplaced fields are ignored silently. `claude --debug` shows the unrecognized keys.

**Sources**: https://code.claude.com/docs/en/hooks-guide · https://code.claude.com/docs/en/hooks · https://code.claude.com/docs/en/permissions · https://code.claude.com/docs/en/best-practices · https://code.claude.com/docs/en/goal

---

#### L1.5 `courses/claude-code-workflows/subagents` — Subagents

- **sidebar.order** 5 · **Time** 120 min · **Prereqs** L0.2, L0.4, L1.3
- **Description**: Know what a subagent is, when it pays off, how to define one, and how fan-out, forks, background runs, and nesting behave.

**Objectives**
1. Explain what a subagent gets at startup and what returns to your session.
2. Write a custom subagent with restricted tools, model, and effort.
3. Decide when to use a subagent versus staying in the main conversation, including the cost.
4. Fan work out to several subagents and fan the results back in.

**Key concepts**
- **Definition**: a specialized assistant with its own context window, system prompt, tool access, and permissions. Claude delegates when a task matches its `description`; only the summary returns, keeping search results and logs out of your session. Subagent requests count toward the same usage limits.
- **Built-ins**: **Explore** (read-only fast search, Write/Edit denied, thoroughness quick/medium/very thorough), **Plan** (read-only research in plan mode), **general-purpose** (all tools), **claude** (catch-all), plus helpers (`statusline-setup`, `claude-code-guide`, `web-fetch`).
- **Custom definitions**: Markdown with YAML frontmatter; the body becomes the system prompt. Priority: managed > `--agents` flag > `.claude/agents/` > `~/.claude/agents/` > plugin. Required: `name`, `description`. Common fields: `tools` (allowlist), `disallowedTools`, `model` (`sonnet`, `opus`, `haiku`, `fable`, full ID, or `inherit`), `effort`, `permissionMode`, `skills` (preloaded), `hooks`, `memory`, `isolation: worktree`, `background`, `maxTurns`, `mcpServers`, `omitClaudeMd`. Model resolution: per-invocation choice → frontmatter → `CLAUDE_CODE_SUBAGENT_MODEL` → parent's model.
- **What a subagent starts with**: its own system prompt (not Claude Code's), CLAUDE.md and git status (Explore and Plan start with neither), preloaded skills, and the prompt the parent passes. Not the parent's conversation, so the delegation prompt must carry paths and decisions.
- **Forks**: a fork inherits the conversation so far and the parent's exact tools. Fork mode is on by default in interactive sessions; `/subtask` starts one.
- **Foreground vs background**: foreground blocks the main conversation; background runs concurrently (permission prompts surface in your session). Custom subagents Claude spawns start in the background by default; `Ctrl+B` moves a running one to the background.
- **Nesting and limits**: subagents can spawn subagents up to three layers below the main conversation (`CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH`; `1` disables nesting); 20 concurrent by default (`CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS`).
- **Resume**: each invocation is new; ask Claude to resume one and it uses `SendMessage` with the agent's ID or name, keeping its history.
- **When it pays off** (best practices): independent work in parallel; keeping long output out of your context; a reviewer that hasn't seen how the code was written; fewer tools than the main session. **Costs**: tokens (each sends its own requests) and sometimes time (a fresh subagent re-gathers context). Same model by default, so parallelism or fresh eyes, not a smarter answer. Use `model: haiku` for simple jobs and ask for short summaries.
- **Invoke**: by name in a prompt, `@"name (agent)"` mention, or `claude --agent <name>` for a whole session.

**Your stack and the hub**
- **Survey 40 dbt models in parallel**: the main session runs `dbt ls --resource-type model --select marts` and splits the list into four batches; four `model-auditor` subagents (`model: haiku`, `effort: low`, `tools: Read, Grep, Glob`) each return one line per model (materialization, key tests present, upstream sources); the main session merges them into one table.
- **Live example (this hub)**: `/learn-add` fans out several read-only `doc-scout` subagents (Sonnet, medium, tools WebSearch/WebFetch/Read/Grep/Glob, "never writes files"), one per topic, and fans their findings in to the `course-planner` (`opus`, `high`, tools include Write, so it can write this plan). Several `page-builder` subagents then build lessons in parallel, and no two agents edit the same file, which is the rule that makes fan-out safe.

**Diagram (new `FanOut`)**
- Centre-left node "Main session" with its own mini context meter. Four worker nodes to the right labelled `model-auditor #1…#4`, each with badges `haiku · low · Read/Grep/Glob` and its own mini meter.
- Steps:
  1. Main runs `dbt ls` (40 models appear as dots).
  2. Fan-out: dots split into four groups of 10 and fly to the workers.
  3. Workers' meters fill as they read files (main meter unchanged).
  4. Fan-in: each worker sends back a small "10-line summary" chip; the main meter grows only a little.
  5. Synthesis: chips merge into a table card.
  6. Toggle "without subagents": replay where all 40 files flow into the main meter, which fills far higher.
  7. Info step: a nested worker spawning a child (depth badge "layer 2 of 3") and a counter "running 4 / limit 20".
- Notice: the workers' reading never touches the main window; you pay tokens in each worker; the result is only as good as the delegation prompt.

**Exercise (your repo)**
1. Create `.claude/agents/module-auditor.md` (Terraform) or `model-auditor.md` (dbt) with `tools: Read, Grep, Glob`, `model: haiku`, `effort: low`, and a body that demands at most 5 lines per item.
2. Ask Claude to audit every module or model with it in parallel and merge the results.
3. Repeat inline (no subagent) in a fresh session and compare `/context` and `/usage`.
4. Try `/subtask` for a side question and note that the fork already knew the conversation.

**Self-check**
1. Q: What does a (non-fork) subagent know about your conversation? A: Only what the parent passes in the delegation prompt (plus its own system prompt, CLAUDE.md and git status unless it is Explore or Plan, and preloaded skills).
2. Q: Name two situations where a subagent is *not* worth it. A: Quick targeted changes and iterative back-and-forth where phases share context; also when latency matters, since a fresh subagent must re-gather context.
3. Q: How do you make a reviewer that cannot edit files, enforced by Claude Code rather than by a prompt? A: A custom subagent with `tools: Read, Grep, Glob`.

**Sources**: https://code.claude.com/docs/en/sub-agents · https://code.claude.com/docs/en/best-practices · https://code.claude.com/docs/en/agents · https://code.claude.com/docs/en/features-overview

---

#### L1.6 `courses/claude-code-workflows/sessions-and-worktrees` — Sessions and worktrees

- **sidebar.order** 6 · **Time** 90 min · **Prereqs** L1.5
- **Description**: Name, resume, and branch sessions, and run parallel sessions safely in isolated git worktrees.

**Objectives**
1. Resume, name, and branch sessions, and say what a resume restores and what it doesn't.
2. Start isolated sessions with `--worktree`, carry gitignored files with `.worktreeinclude`, and clean up.
3. Isolate subagents in worktrees and know what worktrees still share.

**Key concepts**
- **Sessions**: saved continuously as JSONL at `~/.claude/projects/<project>/<session-id>.jsonl` (30-day retention by default, `cleanupPeriodDays`). `claude --continue` reopens the most recent in this directory; `claude --resume` opens the picker (or takes a name, ID, or transcript path); `/resume` switches inside a session; `claude --from-pr <n>` filters to sessions linked to a PR.
- **Names**: `claude -n auth-refactor` or `/rename auth-refactor`; accepting a plan auto-titles the session. Names are resume handles.
- **Branching**: `/branch [name]` or `--continue --fork-session` copies the conversation into a new session ID; the original stays intact. Resuming the same session in two terminals writes to one transcript and can lose messages; fork instead.
- **What a resume restores**: history, model, permission mode (with exceptions), an active `/goal`, session-scoped scheduled tasks (with exceptions). Background commands are not restarted. Pass flags again: `--mcp-config`, `--add-dir`, `--settings`, `--allowedTools`, etc.
- **`/clear`** starts fresh; the old session remains resumable.
- **Worktrees**: `claude --worktree <name>` (`-w`) creates `.claude/worktrees/<name>/` on branch `worktree-<name>`, branched from the remote default branch by default (`worktree.baseRef: "head"` branches from your current HEAD instead). `claude --worktree "#1234"` branches from a PR. Add `.claude/worktrees/` to `.gitignore`. Ask Claude to "work in a worktree" mid-session (it uses `EnterWorktree`).
- **`.worktreeinclude`** (gitignore syntax) copies gitignored files such as `.env` into each new worktree. A worktree is a fresh checkout: install dependencies there.
- **Isolation**: in an isolated worktree session, Claude Code blocks edits, command working directories, and git redirects that target the main checkout; subagents spawned from it inherit the checks. Subagents can get their own worktree with `isolation: worktree`.
- **Cleanup**: on exit, a clean worktree from an unnamed session is removed automatically; one with work prompts keep/remove. Gitignored files don't count as work, so they can be lost on removal. `-p` runs don't clean up their worktrees.
- **Shared**: the `.git` directory, project-scope plugins, and "don't ask again" Bash approvals (saved to the main checkout's `.claude/settings.local.json`).

**Your stack**
Two parallel sessions: `claude -w incremental-orders` refactors `fct_orders` to incremental while `claude -w dag-retries` fixes retries in an Airflow DAG. `.worktreeinclude` lists `.env` (non-secret local config). For Terraform, each worktree needs its own `terraform init`; both still point at the same remote state, so never run state-changing commands from two worktrees at once (state locking protects you, but plan outputs can interleave).

**Diagram (`Timeline`, lanes variant)**
- Top: a git history line `main` with two branches peeling off to boxes `.claude/worktrees/incremental-orders` (branch `worktree-incremental-orders`) and `.claude/worktrees/dag-retries`.
- Lanes below: Session A (in worktree 1), Session B (in worktree 2), Session C (main checkout).
- Events: Session A runs `/branch try-merge-strategy` → a new lane A′ forks off with a new session ID tag (original lane continues); Session C does `/clear` → lane ends with "resumable" marker and a new lane starts; Session B exits → prompt bubble "keep or remove?" → "remove" → worktree box fades, with a red note "gitignored files removed too".
- Notice: forks get new IDs; resume continues the same ID; worktrees isolate files, not state.

**Exercise (your repo)**
1. Name your current session with `/rename`, branch it with `/branch alt`, try something, then `/resume` the original.
2. Start `claude -w <task>`, add a `.worktreeinclude` if you need local config, run your tests there, exit and choose keep. Check `git worktree list`.
3. Resume it with `claude --worktree <name> --resume <session-id>`, finish, and remove it.

**Self-check**
1. Q: What is the difference between `--continue` and `/branch`? A: `--continue` reopens the same session ID and appends to it; `/branch` copies the history into a new session ID and leaves the original unchanged.
2. Q: Your worktree has an untracked-but-gitignored `.env` and you choose remove on exit. What happens to `.env`? A: It is deleted with the worktree; gitignored files don't count as work, so copy them out first (or recreate via `.worktreeinclude`).
3. Q: Which setting makes new worktrees start from your current local HEAD? A: `worktree.baseRef: "head"`.

**Sources**: https://code.claude.com/docs/en/sessions · https://code.claude.com/docs/en/worktrees · https://code.claude.com/docs/en/how-claude-code-works

---

#### L1.7 `courses/claude-code-workflows/parallel-agents` — Parallel work at scale

- **sidebar.order** 7 · **Time** 120 min · **Prereqs** L1.5, L1.6
- **Description**: Choose between subagents, agent view, agent teams, and dynamic workflows, and run a cross-checked workflow on a slice of your repo.

**Objectives**
1. Choose a parallel approach by answering three questions (who coordinates, do workers talk, same files?).
2. Describe how agent teams coordinate and when they are worth their cost.
3. Start, watch, save, and rerun a dynamic workflow, and read its script.

**Key concepts**
- **Five approaches** (docs table): subagents (delegated workers inside one session); **agent view** (`claude agents`; dispatch and monitor background sessions; research preview); **agent teams** (a lead plus teammates with a shared task list and messaging; experimental, off by default); **projects** (one ongoing conversation at claude.ai/code or the desktop app that starts parallel threads; public beta); **dynamic workflows** (a script runs many subagents and cross-checks results). Helpers: worktrees, cross-session messaging, and the bundled `/batch` skill (splits one large change into 5 to 30 worktree-isolated subagents).
- **Choosing**: Claude delegates and collects in one conversation → subagents; you hand off independent tasks and check back → agent view; Claude plans and supervises peers who talk → agent teams; a script holds the plan → workflow. Same files → isolate with worktrees (agent teams don't isolate teammates; partition files).
- **Agent teams**: enable with `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`. Teammates are full independent sessions with their own context; they load CLAUDE.md, MCP, skills, but not the lead's history (give context in the spawn prompt). Shared task list (pending, in progress, completed; dependencies), mailbox messaging, direct messages to any teammate. Start with 3 to 5 teammates; token cost scales linearly. No nested teams; one team per session. While enabled, a subagent that Claude names launches as a teammate. Hooks `TeammateIdle`, `TaskCreated`, `TaskCompleted` act as quality gates.
- **Dynamic workflows**: a JavaScript script Claude writes; a runtime executes it in the background. `agent()` spawns one subagent (optionally with a JSON `schema`), `pipeline()` runs one per item, `parallel()` runs a set concurrently, `phase()` groups for the progress view, `log()` prints. Intermediate results live in script variables, so your context holds only the final answer, and patterns like adversarial verification become repeatable.
- **Starting one**: include `ultracode` in a prompt or ask "use a workflow"; or `/effort ultracode` for the session (Claude plans a workflow for every substantive task; more tokens). Bundled: `/deep-research <question>`. On Pro, turn workflows on in `/config` first.
- **Watching and saving**: `/workflows` shows phases and agent counts (`p` pause, `x` stop, `s` save). Saved scripts go to `.claude/workflows/` (shared) or `~/.claude/workflows/` and run as `/<name>`; pass input via `args`.
- **Limits**: 16 concurrent agents by default, up to 4,096 items per `parallel()`/`pipeline()` call, 1,000 agents per run; a "Large workflow" warning above 25 agents or 1.5M projected tokens; a size guideline (`small` <5, `medium` <10, `large` <50 agents). Scripts can't use `Date.now()`/`Math.random()` (so relaunches replay deterministically), can't import modules, and take no mid-run user input. Runs are resumable within the session.

**Your stack**
- **Workflow**: "use a workflow to check every mart model under `models/marts/` for a primary key with both `unique` and `not_null` tests; adversarially verify each finding; return one table". Phases: discover (one agent lists models with a schema) → pipeline (one auditor per model) → verify (a second agent challenges each "missing test" claim) → synthesize.
- **Agent team**: a late-data incident with competing hypotheses: one teammate checks Airflow scheduling and sensor timeouts, one checks Snowflake warehouse suspension and queueing, one checks upstream S3 delivery times; they message each other to disprove theories.

**Diagram 1 (new `DecisionTree`)**
- Q1 "Who coordinates?" → (a) "Claude, inside one conversation" → **Subagents**; (b) "Me: I dispatch and check back" → **Agent view**; (c) "Claude supervises peers who must talk" → **Agent teams** (badge: experimental); (d) "A script, for dozens to hundreds of agents or cross-checked results" → **Dynamic workflow**.
- Q2 (for any leaf) "Do they edit the same files?" → yes → add **worktrees** (or partition files for teams).
- Animation: the tree draws; three example tasks walk through it ("survey 40 models" → subagents; "audit 300 models with verification" → workflow; "incident with three hypotheses" → agent team).

**Diagram 2 (`FanOut`, pipeline variant)**
- Phases left to right: Discover (1 agent) → Audit (N agents, counter "running 16 / 16 max"; queue of waiting items) → Verify (N agents challenging) → Synthesize (1). Rejected findings drop out between Verify and Synthesize with a strike-through.
- Notice: the script, not the conversation, holds the loop; your context gets only the final table.

**Exercise (your repo)**
1. On one directory only (cost control), run: "ultracode: audit every Lambda handler under `<dir>` for missing structured logging and unhandled exceptions, adversarially verify each finding before reporting".
2. Watch `/workflows`, open one agent's detail, then save the run with `s`.
3. Read the saved script in `.claude/workflows/` and identify `agent()`, `pipeline()`, and the verification phase.
4. (Optional, if you accept the cost) enable agent teams and run a three-teammate PR review (security, performance, tests).

**Self-check**
1. Q: Where do a workflow's intermediate results live, and why does that matter? A: In script variables run by the workflow runtime; Claude's context holds only the final answer, so large fan-outs don't flood your session.
2. Q: What changes when you set `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` even if you never ask for a team? A: A subagent Claude names launches as a teammate, so teams can form during ordinary delegation.
3. Q: Two workers must edit files in the same repo without conflicts. What do you add? A: Worktree isolation (separate checkouts), or for agent teams, a file partition per teammate.

**Sources**: https://code.claude.com/docs/en/agents · https://code.claude.com/docs/en/workflows · https://code.claude.com/docs/en/agent-teams · https://code.claude.com/docs/en/worktrees

---

#### L1.8 `courses/claude-code-workflows/loops-and-scheduling` — Loops, goals, and scheduling

- **sidebar.order** 8 · **Time** 90 min · **Prereqs** L1.4
- **Description**: Keep Claude working with `/loop` (time), `/goal` (condition), or a Stop hook (your logic), and pick the right scheduler for work that must outlive a session.

**Objectives**
1. Run fixed-interval, self-paced, and maintenance `/loop`s and stop each correctly.
2. Write a `/goal` condition the evaluator can actually judge.
3. Choose between `/loop`, Desktop scheduled tasks, cloud scheduled tasks, and GitHub Actions for a recurring job.

**Key concepts**
- **Three ways to keep a session running**: `/goal` (next turn when the previous finishes; stops when a model confirms the condition, judges it impossible, or an unfixable error occurs), `/loop` (next turn when an interval elapses), a Stop hook (your script or prompt decides).
- **`/loop` forms**: interval + prompt (`/loop 5m check the deploy`) runs on a fixed cron schedule (units `s`, `m`, `h`, `d`; seconds round up to a minute; odd intervals like `7m` are rounded to a clean cron step); prompt only (`/loop check the deploy`) is **self-paced**: after each iteration Claude picks a delay between 1 minute and 1 hour and prints why; bare `/loop` runs the built-in maintenance prompt (continue unfinished work, tend the branch's PR, then cleanup passes) or your `loop.md` (`.claude/loop.md` overrides `~/.claude/loop.md`; edits apply next iteration; 25,000-byte cap). A skill can be the prompt (`/loop 20m /review-pr 1234`) only if Claude is allowed to invoke it.
- **Stopping**: a self-paced loop: `Esc` on an empty prompt while it waits (Claude can also end it itself); a fixed loop: ask Claude to cancel it (`Esc` doesn't). Recurring tasks expire after 30 days.
- **How they run**: session-scoped; fire between turns when Claude is idle; no catch-up for missed fires; deliberate jitter (for example hourly tasks run 0 to 30 minutes late; `*/5` tasks are not delayed). Underlying tools `CronCreate`, `CronList`, `CronDelete`; up to 50 tasks per session; one-shot reminders by natural language ("in 45 minutes, check whether the tests passed"). The Monitor tool can stream a background script's output instead of polling.
- **`/goal <condition>`**: one goal per session; starts a turn immediately; after each turn a small fast model judges the condition from the conversation only (it doesn't run commands), so write conditions Claude's own output can demonstrate: one measurable end state, a stated check, constraints, and a bound ("or stop after 20 turns"). Up to 4,000 characters. `/goal` alone shows status; `/goal clear` removes it. Works with `claude -p`. It does not change the permission mode, so pair with auto mode for unattended turns. Evaluation tokens are billed on top.
- **Scheduling beyond the session** (docs table): **cloud scheduled tasks** (formerly routines; research preview; Anthropic-managed cloud; machine and session not needed; fresh clone, no local files; connectors per task; triggers: schedule, API, GitHub events; minimum interval 1 hour; create at claude.ai/code/routines or `/schedule`); **Desktop scheduled tasks** (your machine must be on; local files; minimum 1 minute when Claude sets it, 1 hour in the forms); **`/loop`** (open session required); **GitHub Actions** `schedule` trigger (L1.9).

**Your stack**
- `/loop 10m check whether today's daily_orders DAG run succeeded (airflow dags list-runs) and tell me when it does` (fixed) vs `/loop watch the dbt CI run on my branch and fix lint failures` (self-paced).
- `/goal dbt build --select state:modified+ exits 0 with no new test failures, no files outside models/ are changed, or stop after 15 turns`.
- Cloud scheduled task: every morning, read last night's dbt run results artifact in the repo and open an issue summarizing failures. GitHub Actions schedule: a weekly read-only `terraform plan -detailed-exitcode` drift check.

**Diagram 1 (`Timeline`, three lanes)**
- Lane "fixed /loop 10m": evenly spaced ticks, each offset slightly by a jitter whisker.
- Lane "self-paced /loop": irregular ticks with reason bubbles ("build running: 2 min", "PR quiet: 45 min").
- Lane "/goal": back-to-back turns; after each, an evaluator chip shows "not yet met: 3 tests failing" → "not yet met: 1 failing" → "met" (green), then the lane ends.
- Notice: who decides when the next turn starts (clock, Claude, or an evaluator).

**Diagram 2 (`ComparisonMatrix`)**: Cloud vs Desktop vs `/loop` (plus a GitHub Actions column) across "runs on", "machine on?", "open session?", "persistent?", "local files?", "minimum interval". Values exactly as in the docs table.

**Exercise (your repo)**
1. Start a self-paced loop that watches CI on your current branch (for example via `gh run list`) and summarizes failures; stop it with `Esc`.
2. Start a fixed `/loop 5m` for the same check, then cancel it by asking Claude.
3. Set a `/goal` on a real, verifiable condition (a lint command exits 0 and `git status` shows only intended files, or stop after 10 turns). Read the evaluator's reasons with `Ctrl+O`.
4. Write a `.claude/loop.md` for your repo's routine maintenance.

**Self-check**
1. Q: How do you stop `/loop 5m …`? A: Ask Claude to cancel it (or wait for the 30-day expiry); `Esc` stops only a self-paced loop waiting for its next iteration.
2. Q: Why might "the code is clean" be a weak `/goal` condition? A: The evaluator only reads the conversation and can't run checks; a condition needs a measurable end state that Claude's output demonstrates (for example a command exiting 0).
3. Q: A nightly job must run when your laptop is closed and doesn't need local files. Which option? A: A cloud scheduled task (or a GitHub Actions schedule).

**Sources**: https://code.claude.com/docs/en/scheduled-tasks · https://code.claude.com/docs/en/goal · https://code.claude.com/docs/en/routines · https://code.claude.com/docs/en/desktop-scheduled-tasks **[VERIFY: Desktop page not read in full]**

---

#### L1.9 `courses/claude-code-workflows/headless-and-ci` — Headless Claude and CI

- **sidebar.order** 9 · **Time** 120 min · **Prereqs** L0.3, L1.3
- **Description**: Run Claude Code from scripts and GitHub Actions with predictable permissions, structured output, and cost limits.

**Objectives**
1. Run `claude -p` with `--bare`, an output format, a JSON schema, and tool permissions.
2. Choose permission settings for an unattended run.
3. Configure `anthropics/claude-code-action@v1` in interactive and automation modes with least-privilege permissions.

**Key concepts**
- **`claude -p "<prompt>"`** (`--print`) runs the same loop non-interactively (it is the Agent SDK via the CLI). Exit code 0 on success, non-zero on failure. Reads stdin (capped at 10 MB): `cat build-error.txt | claude -p 'explain the root cause'`.
- **`--bare`**: skips auto-discovery of hooks, skills, commands, subagents, plugins, MCP servers, auto memory, and CLAUDE.md; recommended for scripted runs and planned to become the default for `-p`. Needs `ANTHROPIC_API_KEY` (or an `apiKeyHelper`); never uses your subscription login. Load what you need with flags: `--append-system-prompt[-file]`, `--settings`, `--mcp-config`, `--agents`, `--plugin-dir`.
- **Security note**: without `--bare`, a `-p` run executes the project's hooks and connects its `.mcp.json` servers even in a folder you never trusted, with no trust dialog.
- **Output**: `--output-format text | json | stream-json`. JSON includes `result`, `session_id`, usage, and `total_cost_usd` (a client-side estimate). `--json-schema '<schema>'` with `--output-format json` puts schema-conforming output in `structured_output` (check it exists before use).
- **Permissions**: `--allowedTools "Read,Edit,Bash(git diff *)"` (rule syntax from L0.3); `--permission-mode dontAsk | acceptEdits | auto`; `--permission-prompts none` denies anything that would wait for an approver. With nothing set, `-p` starts in Manual mode, where unapproved calls are denied.
- **Limits**: `--max-turns`, `--max-budget-usd`. **Continuity**: `--continue`, `--resume <session_id>`. **Skills**: user-invoked skills work in `-p` (`claude -p "/pr-risk"`). `/goal` works too.
- **GitHub Actions**: `anthropics/claude-code-action@v1`, built on the Agent SDK. Setup with `/install-github-app` (github.com only) or manually: install the Claude GitHub App, add `ANTHROPIC_API_KEY` or `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`) as a secret, copy a workflow. **Interactive mode** (no `prompt`): responds to `@claude` in issues and PRs. **Automation mode** (`prompt` given): runs on any event, including `schedule`. Inputs: `prompt` (text or `/skill-name`, after `actions/checkout`), `claude_args` (any CLI flags, for example `--max-turns 5 --model claude-sonnet-5-5 --allowedTools "…"`), `settings`, `plugins`, `use_bedrock`. Who can trigger: users with write access; bots only if listed in `allowed_bots`. Organization-wide auth without long-lived secrets: workload identity federation (OIDC; `id-token: write`). Commits made with `GITHUB_TOKEN` don't trigger other workflows. Control cost with `--max-turns`, job timeouts, and concurrency.

**Your stack and the hub**
- Script: `git diff main...HEAD -- '*.sql' | claude --bare -p "Rate the risk of these dbt changes" --output-format json --json-schema '{"type":"object","properties":{"risk":{"type":"string","enum":["low","medium","high"]},"reasons":{"type":"array","items":{"type":"string"}}},"required":["risk","reasons"]}' | jq '.structured_output'`.
- Workflow: on `pull_request` touching `models/**`, run the action with `prompt: "/dbt-model-review"` (the skill from L1.3) and `claude_args: --max-turns 8 --allowedTools "Read,Grep,Glob,Bash(dbt parse *)"`, with `permissions: contents: read, pull-requests: write, id-token: write`.
- **Live example (this hub)**: `.github/workflows/deploy.yml` is not a Claude workflow, but it shows the same least-privilege habits: top-level `permissions` limited to `contents: read`, `pages: write`, `id-token: write`, and a `concurrency` group so only one deploy runs. Quote that block.

**Diagram 1 (new `PipelineFlow`)**
- Stages: GitHub event (PR opened, `@claude` comment, or cron) → `actions/checkout` → `claude-code-action@v1` (inputs shown on a card: `prompt`, `claude_args`) → Claude loop (a mini `LoopDiagram` icon with a fence labelled "allowed tools only") → outputs: PR comment / run log / artifact.
- Gates drawn as checkpoints: "write access or allowed_bots", "permissions block", "--max-turns".
- Animation: two runs: (a) interactive: a comment bubble "@claude review the incremental logic" enters, output is a reply comment; (b) automation: a clock icon enters, output goes to the run log.
- Notice: the workflow's `permissions` and `--allowedTools` are two different fences (GitHub token vs Claude tools).

**Diagram 2 (`SequenceFlow`, pipe variant)**: `git diff` → stdin → `claude --bare -p` → JSON (`result`, `structured_output`, `total_cost_usd`) → `jq` → exit code to the shell. Show the 10 MB stdin cap as a note.

**Exercise (your repo)**
1. Write a local script that pipes `git diff main...HEAD` into `claude --bare -p` with a JSON schema returning `risk` and `reasons`, and prints `structured_output` with `jq`. Run it on two branches.
2. Add `--max-budget-usd 0.50` and `--max-turns 3`; trigger the limit once on purpose and read the result.
3. Draft (do not merge yet) a review workflow for a sandbox repo or this hub, with least-privilege `permissions` and `--allowedTools`. Ask before enabling it anywhere (see section 6, question 4).

**Self-check**
1. Q: Why use `--bare` in CI? A: Predictable, faster runs that don't pick up hooks, MCP servers, CLAUDE.md, or plugins from the host or an untrusted checkout; you pass exactly what the run needs via flags.
2. Q: Where does schema-conforming output appear with `--json-schema`? A: In the `structured_output` field of the JSON result (absent if the run ended without valid structured output).
3. Q: What decides whether the action waits for `@claude`? A: Whether the workflow provides a `prompt` input: none → interactive mode (waits for the trigger phrase); given → automation mode.

**Sources**: https://code.claude.com/docs/en/headless · https://code.claude.com/docs/en/github-actions · https://code.claude.com/docs/en/permissions

---

#### L1.10 `courses/claude-code-workflows/capstone-setup-review` — Capstone: review and harden your setup

- **sidebar.order** 10 · **Time** 120 min · **Prereqs** L1.1 to L1.9
- **Description**: Audit your Claude Code setup end to end, move guardrails into enforcement, and package what another repo could reuse.

**Objectives**
1. Produce a one-page inventory of your setup with each item's load time and context cost.
2. Move at least two guardrails from instructions to hooks or deny rules, and delete one obsolete instruction.
3. Decide what (if anything) to package as a plugin for reuse.

**Key concepts**
- Revisit the extension map (L0.5) with real data: `/context` (what loads), `/usage` (usage by skill, subagent, plugin, MCP server on paid plans), `/memory`, `/hooks`, `/permissions`.
- **Instruction audit**: `/doctor prompt-audit` **[VERIFY]**; the docs' rule of thumb: emphasis that keeps failing → hook; hooks that are only preferences → delete.
- **Plugins** bundle skills, hooks, subagents, and MCP servers into one installable unit, namespaced (`/my-plugin:review`), shared through marketplaces; use them when a second repo needs the same setup. `claude plugin validate` checks files. **[VERIFY plugin manifest fields before writing any plugin steps on the page: https://code.claude.com/docs/en/plugins/create]**

**Your stack**
A "data-engineering baseline" plugin: the `/pr-risk` and `/dbt-model-review` skills, the secret-staging hook, the `model-auditor` subagent, and a read-only warehouse MCP server config (from Track 2).

**Diagram (`LayerStack`, map variant reused from L0.5)** with the learner's real inventory: tiles show "before" placement, then animate moving two blue CLAUDE.md lines into amber hook tiles and one tile being removed. End state: the plugin box wraps the reusable tiles.

**Exercise (your repo)**: run the audit, make the moves, write a short "setup README" section in your repo, and optionally scaffold the plugin in a separate repo.

**Self-check**
1. Q: Which command shows which skills and subagents use the most of your usage? A: `/usage` (on Pro, Max, Ultra, Team, and Enterprise).
2. Q: When is a plugin worth it over copying files? A: When a second repository (or a team) needs the same skills, hooks, agents, and MCP config and you want one versioned, installable unit.
3. Q: A CLAUDE.md line in bold caps still gets missed. What do you do? A: Make it a hook or a permission rule; emphasis doesn't make an instruction deterministic.

**Sources**: https://code.claude.com/docs/en/features-overview · https://code.claude.com/docs/en/best-practices · https://code.claude.com/docs/en/plugins/overview **[VERIFY: not read in full]**

---

### Track 2: Agents and MCP for data systems (`agents-and-mcp`)

#### L2.1 `courses/agents-and-mcp/mcp-concepts` — MCP concepts

- **sidebar.order** 1 · **Time** 90 min · **Prereqs** L0.5
- **Description**: Understand MCP's participants, primitives, layers, and message flow well enough to read any server's traffic.

**Objectives**
1. Name MCP's three participants and how many clients a host creates.
2. Distinguish tools, resources, and prompts, and give a warehouse example of each.
3. Trace a tool call from discovery to result through the data and transport layers.

**Key concepts**
- **Participants**: an **MCP host** (an AI application such as Claude Code) creates one **MCP client** per **MCP server** it connects to; each client holds a dedicated connection. "Server" means the program that serves context, local or remote.
- **Layers**: the **data layer** is JSON-RPC 2.0 (discovery, primitives, notifications); the **transport layer** is **stdio** (local process, typically one client) or **Streamable HTTP** (HTTP POST plus optional server-sent events; remote; standard auth such as bearer tokens; OAuth recommended).
- **Server primitives**: **tools** (functions the model can call to act, for example run a query), **resources** (data that provides context, for example a table schema), **prompts** (reusable templates, for example few-shot examples for a query tool). Each has `*/list` discovery plus `tools/call`, `resources/read`, or `prompts/get`.
- **Client primitive**: **elicitation** (`elicitation/create`): a server asks the user for input or confirmation.
- **Current spec (protocol version `2026-07-28`)**: MCP is now **stateless**: every request carries the protocol version and capabilities in `_meta`; servers must implement `server/discover` (version, capabilities, identity; optional for clients to call). Change notifications are opt-in via a long-lived `subscriptions/listen` stream. **Roots, sampling, and protocol logging are deprecated** in this version (pass paths as parameters; call model APIs directly; log to stderr or OpenTelemetry). Optional extensions exist, such as Tasks for long-running requests.
- **Tool results**: a `content` array (text, image, audio, resource link, embedded resource) and optional `structuredContent` (machine-readable JSON).

**Your stack**
A Snowflake catalog server: tool `run_readonly_query(sql, limit)`; resource for a table's columns (for example a URI like `schema://ANALYTICS/MARTS/FCT_ORDERS`); prompt `explain-model` with few-shot examples. The tool runs queries; the resource gives context without a query; the prompt structures how the user asks.

**Diagram (`SequenceFlow`)**
- Lanes: Claude Code (host) · MCP client · MCP server · Snowflake.
- Messages: `server/discover` → result (capabilities: tools, resources) · `tools/list` → two tools with input schemas · (model decides) · `tools/call run_readonly_query {sql, limit: 50}` → server → Snowflake query → rows → result `content` (text table) + `structuredContent` (rows as JSON) → back to the host and into the model's context.
- A band at the bottom labels every arrow "JSON-RPC 2.0 over stdio" (toggle to "Streamable HTTP").
- A side card shows a `_meta` block with `io.modelcontextprotocol/protocolVersion: "2026-07-28"`.
- Notice: discovery happens before use; the model sees tool names and schemas, never the connection; transport is swappable.

**Exercise**
1. Run `claude mcp list` and `/mcp`; for each server you have, note transport (stdio/HTTP), scope, and whether it exposes tools, resources, or prompts.
2. Use the MCP Inspector (the protocol's development tool) against one reference server and watch the discovery and tool-call messages. **[VERIFY: Inspector launch command at build time; see https://github.com/modelcontextprotocol/inspector]**

**Self-check**
1. Q: Claude Code connects to three MCP servers. How many MCP clients exist? A: Three, one per server.
2. Q: Your server exposes a table's schema so Claude can read it without running a query. Which primitive? A: A resource.
3. Q: In the `2026-07-28` spec, how does a client learn a server's capabilities? A: Via the `server/discover` request (and every request carries version and capabilities in `_meta`; the protocol is stateless).

**Sources**: https://modelcontextprotocol.io/docs/learn/architecture · https://modelcontextprotocol.io/docs/develop/build-server

---

#### L2.2 `courses/agents-and-mcp/using-mcp-servers` — Using MCP servers in Claude Code

- **sidebar.order** 2 · **Time** 90 min · **Prereqs** L2.1, L0.3
- **Description**: Add, scope, secure, and use MCP servers in Claude Code, including resources, prompts, and output limits.

**Objectives**
1. Add stdio and HTTP servers with `claude mcp add` at the right scope.
2. Write permission rules for MCP tools and keep secrets out of `.mcp.json`.
3. Use MCP resources (`@` mentions) and prompts (`/mcp__…`) and handle large outputs.

**Key concepts**
- **Add**: `claude mcp add --transport http <name> <url>` (recommended for remote); `--header "Authorization: Bearer …"`; stdio: options before `--`, server command after: `claude mcp add --env KEY=value --transport stdio <name> -- <command> <args>`; `claude mcp add-json <name> '<json>'`. SSE is deprecated. A JSON entry with `url` but no `type` is an error.
- **Manage**: `claude mcp list | get | remove | login | logout`; `/mcp` in a session shows status and handles OAuth.
- **Scopes**: `local` (default; `~/.claude.json` under the project path; just you), `project` (`.mcp.json` at repo root; shared via git; approval prompt in interactive sessions), `user` (`~/.claude.json`; all your projects). Precedence: local > project > user > plugin > claude.ai connectors; the whole entry from the winning scope is used (no merging).
- **Env expansion** in `.mcp.json` (`${VAR}`, `${VAR:-default}`) in `command`, `args`, `env`, `url`, `headers`; keep secrets in your environment, not in the file. Some credential variables read as empty in a remote server's `url`/`headers` to prevent exfiltration.
- **Tool names**: `mcp__<server>__<tool>` (plugin servers: `mcp__plugin_<plugin>_<server>__<tool>`); use in permission rules, subagent `tools`, and hook matchers. Names longer than 128 characters are left out.
- **Context**: tool search is on by default, so only tool names and server instructions use context until a tool is used.
- **Resources and prompts**: type `@` to list resources; reference as `@server:protocol://resource/path`. MCP prompts appear as `/servername:promptname (MCP)` and run as `/mcp__servername__promptname args`.
- **Output limits**: `MAX_MCP_OUTPUT_TOKENS` adjusts the token limit; text results over 50,000 characters are saved to a file (unless the tool declares `anthropic/maxResultSizeChars`). Calls running past 2 minutes move to the background. Timeouts: `MCP_TIMEOUT` (startup), `MCP_TOOL_TIMEOUT`, per-server `timeout`.

**Your stack**
`.mcp.json` (project scope) for the warehouse server you build in L2.3:
```json
{ "mcpServers": { "warehouse": { "type": "stdio", "command": "uv",
  "args": ["run", "--directory", "${WAREHOUSE_MCP_DIR}", "server.py"],
  "env": { "SNOWFLAKE_ACCOUNT": "${SNOWFLAKE_ACCOUNT}", "SNOWFLAKE_ROLE": "ANALYST_RO" } } } }
```
Permission rules: allow `mcp__warehouse__list_tables`, `mcp__warehouse__describe_table`; ask `mcp__warehouse__run_readonly_query`. **[VERIFY: the stdio `type` value in `.mcp.json` and the `uv run --directory` invocation; the docs show `type` for http/ws and say entries without `type` are read as stdio]**

**Diagram 1 (`LayerStack`, precedence variant)**: five scope layers (local, project `.mcp.json`, user, plugin, claude.ai connectors). Two servers named `warehouse` defined at project and local: the local one wins entirely (show the project entry greyed, not merged).

**Diagram 2 (`ContextMeter`, small)**: ten MCP servers connected: with tool search, a thin "tool names" sliver; toggle "tool search off": schemas fill a large block. Then one tool used: only its schema loads.

**Exercise**
1. Add an existing MCP server you have access to (for example a GitHub server, or a reference server) at local scope; then move it to project scope via `.mcp.json` with env expansion, and see the approval prompt.
2. Write allow/ask rules for its tools by full name and test both.
3. Reference one of its resources with `@` and run one of its prompts with `/mcp__…` if it offers any.

**Self-check**
1. Q: A server is defined in `.mcp.json` and also with `claude mcp add` (local). Which config is used? A: The local one, entirely; scopes don't merge.
2. Q: How do you allow only the read tool of server `warehouse`? A: An allow rule for `mcp__warehouse__<read_tool>` (and ask or deny for the others).
3. Q: A tool returns 200,000 characters of text. What does Claude Code do? A: Saves the result to a file (text over 50,000 characters) rather than putting it all in context, unless the tool declares a higher `anthropic/maxResultSizeChars`.

**Sources**: https://code.claude.com/docs/en/mcp · https://code.claude.com/docs/en/mcp-quickstart **[VERIFY: quickstart not read]** · https://code.claude.com/docs/en/permissions

---

#### L2.3 `courses/agents-and-mcp/build-warehouse-mcp-server` — Build an MCP server for your warehouse

- **sidebar.order** 3 · **Time** 150 min · **Prereqs** L2.1, L2.2; Python
- **Description**: Build a Python MCP server that exposes INFORMATION_SCHEMA and guarded read-only queries, and connect it to Claude Code.

**Objectives**
1. Create a Python MCP server with the official SDK and expose three typed tools.
2. Enforce read-only access in two layers (database role and code guard) and return actionable errors.
3. Run it over stdio without corrupting the protocol, and register it in Claude Code.

**Key concepts**
- **Setup** (official tutorial, Python): `uv init <name>`, `uv add "mcp[cli]"`. In the current SDK the server class is `MCPServer`: `from mcp.server import MCPServer`; `mcp = MCPServer("warehouse")`. Tools are functions decorated with `@mcp.tool()`; type hints and the docstring (including an `Args:` section) generate the tool definition. Raise `ToolError` (`from mcp.server.mcpserver.exceptions import ToolError`) for failures the model should see. Run with `mcp.run(transport="stdio")`; start with `uv run server.py`. (Older tutorials use `FastMCP`; follow the current docs.)
- **Never write to stdout in a stdio server**: `print()` corrupts the JSON-RPC stream. Log to stderr (`logging` configured to stderr).
- **Read-only in two layers**: the real control is a warehouse role with only `USAGE`/`SELECT` grants (Snowflake) or a read-only connection (DuckDB `read_only=True`); the code guard (accept a single `SELECT`/`WITH` statement, reject `;`-separated statements, enforce a `LIMIT`) is defense in depth and gives the model a clear error. Never trust the guard alone.
- **Keep outputs small**: return compact text (a few dozen rows as a table) and say when results were truncated; Claude Code saves very large outputs to a file anyway (L2.2).
- **Secrets**: connection settings from environment variables (key-pair auth for Snowflake); nothing secret in code or `.mcp.json`.
- **Register**: `claude mcp add --transport stdio warehouse -- uv run --directory <path> server.py` **[VERIFY exact uv flags]**; check with `/mcp`.

**Your stack (code shape for the page)**
Tools:
- `list_tables(schema: str) -> str`: `SELECT table_name, row_count FROM information_schema.tables WHERE table_schema = %s` (Snowflake) or DuckDB equivalent.
- `describe_table(schema: str, table: str) -> str`: columns from `information_schema.columns` (name, type, nullable, comment).
- `run_readonly_query(sql: str, limit: int = 50) -> str`: guard → execute with the read-only role → format.
Use parameter binding for identifiers in INFORMATION_SCHEMA lookups (never string-format user input into SQL). Show a DuckDB version (local file, no cost, `information_schema` supported) first, then the Snowflake connector swap.

**Diagram (`SequenceFlow`)**
- Lanes: You · Claude Code · warehouse server (stdio) · Warehouse.
- Flow A: You "which tables have customer_id?" → Claude calls `list_tables("MARTS")` → server → INFORMATION_SCHEMA → 12 tables → Claude calls `describe_table` on three → returns a short answer.
- Flow B: Claude (or a prompt injection in data) tries `run_readonly_query("DELETE FROM …")` → code guard rejects → `ToolError: only single SELECT statements are allowed` flows back → Claude rephrases as a SELECT. A second shield labelled "role: ANALYST_RO (SELECT only)" sits at the Warehouse lane edge as the second layer.
- A red "stdout" pipe icon with a cross: "print() here breaks the protocol; log to stderr".
- Notice: two independent read-only layers; errors are messages the model can act on.

**Exercise**
1. Build the server against a local DuckDB file with a few tables from your domain (or a dev Snowflake schema if you have a read-only role).
2. Register it in Claude Code, ask three catalog questions, and watch the tool calls.
3. Ask Claude to delete a row and confirm both layers hold.
4. Add a deliberate `print()` and observe the failure, then fix it with stderr logging.

**Self-check**
1. Q: Why can't a stdio MCP server use `print()` for debugging? A: stdout carries the JSON-RPC messages; extra output corrupts them. Log to stderr.
2. Q: Which read-only layer is the real control, and why keep the other? A: The database role (permissions enforced by the warehouse). The code guard adds defense in depth and returns a clear error the model can act on.
3. Q: How does the SDK know a tool's parameters and description? A: From the function's type hints and docstring.

**Sources**: https://modelcontextprotocol.io/docs/develop/build-server · https://modelcontextprotocol.io/docs/learn/architecture · https://code.claude.com/docs/en/mcp

---

#### L2.4 `courses/agents-and-mcp/mcp-server-design` — Designing MCP servers for agents (catalog and orchestrator)

- **sidebar.order** 4 · **Time** 120 min · **Prereqs** L2.3, L1.3
- **Description**: Design task-shaped tools, schemas, and outputs for dbt and Airflow catalogs, and pair the server with a skill.

**Objectives**
1. Redesign an API-mirroring tool set into a small task-shaped one and justify it.
2. Write tool names, descriptions, and input schemas that steer the model, and use annotations correctly.
3. Pair a server with a skill that documents how to use it.

**Key concepts**
- **Tool definitions are prompts**: `name` (unique, clear pattern, for example `catalog_get_lineage` rather than `get`), `title`, `description` (what it does and when to use it), `inputSchema` (JSON Schema; enums for fixed choices). The model reads these to decide.
- **Task-shaped over API-shaped**: fewer, higher-level tools that answer the questions people ask ("why did this DAG fail?") beat one tool per REST endpoint; fewer calls, less context, fewer chances to chain wrongly. (Design guidance; not a spec rule.)
- **Outputs**: concise text plus optional `structuredContent`; paginate or cap; say what was omitted. Claude Code's output limits (L2.2) are the backstop, not the design.
- **Annotations** (metadata hints, not enforcement): `readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`. In the Agent SDK, `readOnlyHint` lets read-only tools run in parallel (L2.6).
- **Confirmation and safety**: leave destructive operations out, or require confirmation (for example through elicitation, the client primitive), plus permission rules on the client (`ask` for `mcp__catalog__trigger_dag_run`).
- **Remote option**: Streamable HTTP with OAuth for a shared team server; stdio for a personal local server.
- **Skill + MCP pairing** (features-overview): MCP gives the connection; a skill holds your schema conventions and query patterns so Claude uses the tools well.

**Your stack**
A catalog server reading dbt's `manifest.json` and the Airflow REST API:
- `catalog_get_lineage(model, direction: "upstream"|"downstream", depth: int)` from `manifest.json` (`parent_map`/`child_map`).
- `airflow_get_failed_runs(dag_id, since_hours)` returning run id, failed task, try number, and the last 30 log lines.
- `catalog_search(term)` across model names, descriptions, and column names.
- `airflow_trigger_dag_run` omitted (or marked destructive and `ask` on the client).
Plus skill `warehouse-conventions` (layers, naming, grain notes, "always check lineage before changing a mart").

**Diagram (new `SplitCompare`)**
- Left "API-shaped": 18 small tool chips (`list_dags`, `get_dag`, `list_dag_runs`, `get_dag_run`, `list_task_instances`, `get_task_instance`, `get_log`, …), a tall context bar, and a call trace of 7 calls to answer "why did daily_orders fail last night?".
- Right "Task-shaped": 3 tool chips, a short bar, and a trace of 1 call (`airflow_get_failed_runs`) plus 1 lineage call.
- Animation: both traces play side by side with a call counter; then a skill card slides in on the right labelled "conventions" attaching to the server.
- Notice: tool design changes call count and context, not just code size. Label counts "illustrative".

**Exercise**
1. Write a one-page design (tools, schemas, outputs, safety) for a catalog server over your dbt project.
2. Implement `catalog_get_lineage` from a local `manifest.json` in your L2.3 server.
3. Write the paired skill and test a question that needs both ("what breaks downstream if I change `stg_orders.order_ts` to a date?").

**Self-check**
1. Q: Does `readOnlyHint: true` stop a tool from writing? A: No. Annotations are hints; the handler and permissions decide what actually happens.
2. Q: Why prefer one `airflow_get_failed_runs` tool over seven endpoint tools? A: Fewer calls and less context to answer the real question, and fewer ways to chain calls wrongly.
3. Q: What does the paired skill add that the server can't? A: Knowledge of conventions and patterns (how and when to use the tools), loaded only when relevant.

**Sources**: https://modelcontextprotocol.io/docs/learn/architecture · https://code.claude.com/docs/en/agent-sdk/custom-tools · https://code.claude.com/docs/en/features-overview · https://code.claude.com/docs/en/mcp

---

#### L2.5 `courses/agents-and-mcp/agent-sdk-basics` — Agent SDK basics

- **sidebar.order** 5 · **Time** 120 min · **Prereqs** L0.1, L1.9; Python 3.10+
- **Description**: Run Claude Code's loop from Python with the Agent SDK, read its message stream, and bound it with turns, budget, effort, and permissions.

**Objectives**
1. Install the SDK and run a `query()` agent with restricted tools.
2. Handle `SystemMessage`, `AssistantMessage`, `UserMessage`, and `ResultMessage`, including error subtypes.
3. Bound a run with `max_turns`, `max_budget_usd`, `effort`, and a permission mode.
4. Choose between the Agent SDK, `claude -p`, the Client SDK, and Managed Agents.

**Key concepts**
- **What it is**: the same tools, agent loop, and context management as Claude Code, as a library. Python package `claude-agent-sdk` (import `claude_agent_sdk`; Python 3.10+), TypeScript `@anthropic-ai/claude-agent-sdk`. Both bundle a native Claude Code binary. Auth with `ANTHROPIC_API_KEY` (or Bedrock/Vertex/Foundry env vars); the SDK doesn't load `.env` files. Third-party products may not offer claude.ai login.
- **Entry point**: `async for message in query(prompt=..., options=ClaudeAgentOptions(...))`. Common options: `allowed_tools` (pre-approve), `tools` (limit which built-ins exist), `disallowed_tools`, `permission_mode`, `system_prompt`, `setting_sources=["project"]` (load CLAUDE.md, skills, hooks from the directory), `max_turns`, `max_budget_usd`, `effort`, `model`, `mcp_servers`, `agents`.
- **Loop and messages**: `SystemMessage` (subtype `init`, later `compact_boundary`), one `AssistantMessage` per content block (text or tool call), `UserMessage` with tool results, optional `StreamEvent`s, and a final `ResultMessage` with `subtype` (`success`, `error_max_turns`, `error_max_budget_usd`, `error_during_execution`, `error_max_structured_output_retries`), `result` (only on success), `total_cost_usd`, `usage`, `num_turns`, `session_id`, `stop_reason`. A single-shot `query()` raises after yielding an error result, so wrap it in `try`.
- **Turn counting**: a turn is one model output plus tool execution; count tool turns plus one for the final text turn when setting `max_turns`. The budget cap includes subagent spend and can be overshot by one response.
- **Permission modes** in the SDK: `default` (needs a `can_use_tool` callback, else deny), `acceptEdits`, `plan`, `dontAsk` (headless), `auto`, `bypassPermissions` (isolated environments only).
- **Parallel tools**: read-only tools (Read, Glob, Grep, MCP tools marked read-only) can run concurrently; Edit, Write, Bash run sequentially.
- **Choosing a surface** (docs table): Agent SDK (embed Claude Code's agent in your app, you host it); Claude Code CLI (interactive or `-p`); Client SDK (call the Messages API; you write the tool loop or use the beta tool runner); Managed Agents (Anthropic hosts the loop and a sandbox; configured via the API).

**Your stack**
A dbt test-triage agent: prompt "Run dbt test on models changed versus main. For each failure, read the model and its tests and propose a fix as a diff. Do not edit files." Options: `allowed_tools=["Read","Grep","Glob","Bash(dbt test *)","Bash(git diff *)"]`, `permission_mode="dontAsk"`, `setting_sources=["project"]`, `max_turns=30`, `max_budget_usd=2.0`, `effort="medium"`. Print tool calls from `AssistantMessage` and cost from `ResultMessage`.

**Diagram 1 (`SequenceFlow`, stream variant)**
- Lanes: Your Python code · Agent SDK (bundled Claude Code) · Tools/repo.
- Stream of message cards in order: `SystemMessage(init)` → `AssistantMessage(tool_use: Bash dbt test …)` → `UserMessage(tool_result: 2 failures)` → `AssistantMessage(Read …)` ×2 → `UserMessage` ×2 → `AssistantMessage(text: proposed diffs)` → `ResultMessage(success, num_turns 4, total_cost_usd 0.03)`. Costs illustrative.
- Second run with `max_turns=2`: ends at `ResultMessage(error_max_turns)`, no `result`, and an exception badge "query() raises".
- Notice: your code only consumes a stream; check `subtype` before reading `result`.

**Diagram 2 (`DecisionTree`)**: "Which surface?" → in a terminal by hand → CLI; scripted, any language → `claude -p`; inside your Python/TS app with Claude Code's built-in tools → Agent SDK; your own tools only, you own the loop → Client SDK (manual loop or tool runner); Anthropic should host the loop and sandbox → Managed Agents (beta).

**Exercise**
1. In a scratch directory inside your dbt project (or a small sample project), build the triage agent and run it.
2. Set `max_turns=2` and handle `error_max_turns` cleanly; then set a tiny `max_budget_usd`.
3. Switch `setting_sources` off and on and observe whether your CLAUDE.md conventions show up in the proposals.

**Self-check**
1. Q: Where is the final answer, and when is it absent? A: `ResultMessage.result`, present only when `subtype == "success"`.
2. Q: What does `setting_sources=["project"]` load? A: The project's CLAUDE.md, skills, and hooks from the working directory, as Claude Code would.
3. Q: You need an agent with Claude Code's built-in file and shell tools inside your Python service. Which surface? A: The Agent SDK.

**Sources**: https://code.claude.com/docs/en/agent-sdk/overview · https://code.claude.com/docs/en/agent-sdk/quickstart · https://code.claude.com/docs/en/agent-sdk/agent-loop

---

#### L2.6 `courses/agents-and-mcp/agent-sdk-custom-tools` — Custom tools in the Agent SDK

- **sidebar.order** 6 · **Time** 120 min · **Prereqs** L2.5, L2.3
- **Description**: Give an agent your own data-quality functions as in-process MCP tools, with correct naming, annotations, and error handling.

**Objectives**
1. Define tools with `@tool` and wrap them with `create_sdk_mcp_server`.
2. Pre-approve them by full name and remove built-ins the agent shouldn't have.
3. Return errors Claude can act on, and mark read-only tools for parallel execution.

**Key concepts**
- **Four parts**: name, description, input schema (a dict like `{"table": str}` with `Annotated[...]` descriptions, or a full JSON Schema dict for enums, ranges, optional fields), and an async handler returning `{"content": [{"type": "text", "text": ...}]}`.
- **Register**: `server = create_sdk_mcp_server(name="dq", version="1.0.0", tools=[...])`; pass `mcp_servers={"dq": server}`. Full tool name: `mcp__{server_key}__{tool_name}` (for example `mcp__dq__null_rate`); wildcard `mcp__dq__*`. The server runs in-process.
- **Availability vs permission**: `tools=[]` removes all built-ins (only your MCP tools remain); `allowed_tools` pre-approves; `disallowed_tools` removes or denies.
- **Errors**: an uncaught exception becomes an error result with the raw message; better, catch and return `"is_error": True` with a composed message (which table, what to try). The loop continues either way.
- **Annotations**: `annotations=ToolAnnotations(readOnlyHint=True)` lets read-only tools run in parallel; custom tools default to sequential. `destructiveHint` matters for approval flows.
- **Limits**: tool search defers SDK MCP tool schemas by default. The Python `@tool` decorator forwards only `content` and `is_error` (no `structuredContent`); use a standalone MCP server (L2.3) for structured results. External servers attach the same way via `mcp_servers`.

**Your stack**
A data-quality agent with tools `row_count(table, date)`, `null_rate(table, column)`, `freshness(table, ts_column)` against DuckDB (or Snowflake with a read-only role), all `readOnlyHint=True`. Prompt: "Check the five mart tables listed in dq.yml and write a markdown DQ report with pass/fail per check." `tools=["Read"]` plus the three MCP tools; `allowed_tools=["Read","mcp__dq__*"]`.

**Diagram (`LayerStack` + naming animation)**
- Left: "Your Python process" box containing the in-process MCP server `dq` with three tool chips; the Agent SDK sits beside it; an external stdio server (`warehouse`, from L2.3) sits outside the box.
- Animation 1: the name `mcp__` + `dq` + `__` + `null_rate` assembles from three pieces into a permission rule chip that slots into `allowed_tools`.
- Animation 2: three read-only calls fire in parallel (three arrows at once); then a non-read-only tool fires alone.
- Animation 3: `freshness` on a missing table returns an `is_error` card "table MARTS.FCT_X not found; did you mean FCT_ORDERS?" and Claude retries correctly.
- Notice: naming formula, parallelism from one hint, errors as guidance.

**Exercise**
Build the DQ agent; run it with and without `readOnlyHint` and compare run time; break one table name and confirm the composed error leads to recovery.

**Self-check**
1. Q: Your server key is `dq` and the tool is `freshness`. What goes in `allowed_tools`? A: `mcp__dq__freshness` (or `mcp__dq__*`).
2. Q: How do you make an agent that can only use your tools? A: Pass `tools=[]` (removes built-ins) and pre-approve your MCP tools.
3. Q: Why return `is_error` instead of raising? A: You control the message Claude reads (context and a next step) instead of a bare exception string.

**Sources**: https://code.claude.com/docs/en/agent-sdk/custom-tools · https://code.claude.com/docs/en/agent-sdk/agent-loop · https://code.claude.com/docs/en/agent-sdk/mcp **[VERIFY: not read]**

---

#### L2.7 `courses/agents-and-mcp/agent-sdk-subagents-and-hooks` — Subagents, hooks, and limits in the SDK

- **sidebar.order** 7 · **Time** 120 min · **Prereqs** L2.6, L1.4, L1.5
- **Description**: Fan an SDK agent out to cheap subagents, guard every tool call with a hook, and cap depth, concurrency, and spend.

**Objectives**
1. Define subagents with `AgentDefinition` and allow the `Agent` tool.
2. Add a `PreToolUse` hook that blocks destructive SQL in any subagent.
3. Cap nesting depth, concurrency, and budget for a run.

**Key concepts**
- **`agents={"name": AgentDefinition(description=..., prompt=..., tools=[...], model="haiku", effort="low", maxTurns=...)}`**; include `"Agent"` in `allowed_tools`. Multi-word fields keep camelCase in Python (`disallowedTools`, `mcpServers`). Programmatic definitions override same-named files in `.claude/agents/`.
- **What subagents inherit**: a fresh context with their own prompt and the Agent tool's prompt string, project CLAUDE.md (via `setting_sources`), and tool definitions; not the parent's history. Put paths and decisions in the delegation prompt.
- **Background by default**: a spawned subagent runs in the background (`status: "async_launched"`); Claude waits when it needs the report or when asked.
- **Caps**: `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` (default 3; `1` disables nesting) and `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` (default 20) via the `env` option (Python merges it into the inherited environment); `max_budget_usd` stops spawning, stops background subagents, and ends with `error_max_budget_usd`.
- **Hooks in the SDK**: callbacks in your process for the same events (`PreToolUse`, `PostToolUse`, `UserPromptSubmit`, `Stop`, `SubagentStart`/`SubagentStop`, `PreCompact`); a rejecting `PreToolUse` prevents execution and Claude receives the reason; they cost no context. **[VERIFY: exact Python hook registration API at https://code.claude.com/docs/en/agent-sdk/hooks before writing code on the page]**
- **Structured output from agents**: see https://code.claude.com/docs/en/agent-sdk/structured-outputs **[VERIFY: not read]**; the CLI equivalent is `--json-schema` (L1.9).
- **Scaling further**: the `Workflow` tool (TypeScript SDK) moves orchestration into a script (L1.7).

**Your stack**
A freshness orchestrator: the main agent reads `sources.yml`, spawns one `freshness-checker` subagent per source group (Haiku, low effort, tools: the `dq` MCP tools only), merges results into a report; a `PreToolUse` hook denies any Bash or query containing `DROP`, `DELETE`, `TRUNCATE`, `ALTER`, or `GRANT`; env caps depth 1 and concurrency 5; `max_budget_usd=3`.

**Diagram (`FanOut` with guard and budget)**
- Main agent node → five checker nodes; each worker's tool-call arrows pass through a small shield icon (the hook). One worker's arrow `DELETE FROM …` is stopped at the shield with a red reason bubble.
- A budget meter on the main node fills as workers report; a depth badge "max depth 1: workers cannot spawn"; a concurrency counter "5 / 5", with a sixth source waiting in a queue.
- Notice: the guard applies to every subagent's calls; caps are enforced by the harness regardless of what Claude decides.

**Exercise**: build the orchestrator on your DQ tools; force the hook to fire by asking a subagent to clean up a table; run once with `max_budget_usd` low enough to trigger the cap.

**Self-check**
1. Q: Your subagent ignored a decision made earlier in the main conversation. Why? A: Non-fork subagents start fresh and receive only the delegation prompt; include the decision in it.
2. Q: Which limit stops subagents from spawning their own subagents? A: `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1`.
3. Q: What happens when the budget cap is reached? A: No new subagents spawn, background subagents stop, and the query ends with `error_max_budget_usd`.

**Sources**: https://code.claude.com/docs/en/agent-sdk/subagents · https://code.claude.com/docs/en/agent-sdk/agent-loop · https://code.claude.com/docs/en/agent-sdk/hooks **[VERIFY]**

---

#### L2.8 `courses/agents-and-mcp/capstone-data-agent` — Capstone: a scheduled data-triage agent

- **sidebar.order** 8 · **Time** 180 min · **Prereqs** L2.1 to L2.7, L1.9
- **Description**: Combine your MCP server, an Agent SDK agent with subagents and hooks, and a CI schedule into a nightly triage report.

**Objectives**
1. Assemble a working agent that uses your catalog/warehouse MCP server, DQ tools, subagents, a guard hook, and caps.
2. Run it headless on a schedule with secrets handled safely and output as an artifact or issue.
3. Write a short design note comparing self-hosting (Agent SDK in CI) with Managed Agents.

**Key concepts** (integration, no new features)
- The agent: catalog tools (L2.4) + DQ tools (L2.6) + subagents per domain (L2.7) + `PreToolUse` guard + `max_budget_usd` + `dontAsk` with explicit `allowed_tools`.
- Hosting: a GitHub Actions `schedule` job running the Python agent (secrets from Actions secrets or OIDC; read-only warehouse role; job timeout and concurrency), or `claude -p` with `--json-schema` if you prefer the CLI (L1.9).
- Alternative: **Managed Agents** (beta, header `managed-agents-2026-04-01`): Anthropic hosts the agent harness and a per-session sandbox (or a self-hosted sandbox); agents are reusable, versioned configs; scheduled deployments run sessions on a cron schedule; billed as tokens plus $0.08 per session-hour while running. Full lesson: L5.4.

**Your stack**: nightly run reads last night's dbt `run_results.json` and Airflow failed runs, triages each failure (lineage, freshness, null rates), and posts a markdown report as a workflow artifact or an issue.

**Diagram (`PipelineFlow`, end-to-end)**: cron trigger → checkout → Python agent (inside: main agent → subagents → MCP servers → warehouse, each edge with a shield/budget badge) → report artifact / issue → you. A side panel "or: Managed Agents" shows the same box hosted by Anthropic with a scheduled deployment icon.

**Exercise**: build and run it once locally, then once in CI on a sandbox repo (or behind a manual `workflow_dispatch` first). Record cost per run from `total_cost_usd`.

**Self-check**
1. Q: Name the three caps you put on an unattended agent run. A: Turns (`max_turns`), spend (`max_budget_usd`), and permissions (`dontAsk` + explicit `allowed_tools`); plus a CI job timeout.
2. Q: Why does the warehouse role matter more than the hook? A: The role is enforced by the warehouse; the hook is defense in depth in your process.
3. Q: What does Managed Agents take off your hands? A: Hosting the agent loop and the tool-execution sandbox (and scheduling via deployments), at the cost of beta status and session-runtime billing ($0.08 per session-hour while `running`, on top of tokens).

**Sources**: all L2 sources · https://code.claude.com/docs/en/github-actions · https://code.claude.com/docs/en/headless

---

### Track 3: Prompting and evaluation (`prompting-and-evals`)

#### L3.1 `courses/prompting-and-evals/prompt-anatomy` — Anatomy of a reliable prompt

- **sidebar.order** 1 · **Time** 90 min · **Prereqs** Track 1
- **Description**: Structure prompts with clear instructions, context and motivation, XML tags, a role, and long-context ordering.

**Objectives**
1. Rewrite a vague prompt using the "brilliant new employee" test.
2. Structure a prompt with XML tags and put long data before the query.
3. Apply the same principles to a CLAUDE.md section or skill body.

**Key concepts** (Prompting best practices)
- **Be clear and direct**: Claude is like a brilliant new employee who lacks your context; specify output format and constraints; use numbered steps when order or completeness matters. Test: would a colleague with minimal context understand it?
- **Add context and motivation**: say *why* ("this is read by a text-to-speech engine, so never use ellipses"); Claude generalizes from the reason.
- **XML tags**: separate instructions, context, examples, and inputs (`<instructions>`, `<context>`, `<input>`); consistent names; nest (`<documents><document index="1"><source>…</source><document_content>…</document_content></document></documents>`).
- **Role**: one sentence in the system prompt focuses behaviour and tone.
- **Long context (20k+ tokens)**: put long documents at the top, query and instructions at the end (queries at the end improved quality by up to 30% in Anthropic's tests); ask Claude to quote relevant parts first.
- **Format control**: say what to do instead of what not to do; matching your prompt's style to the desired output influences it.
- **Current models**: prompts written for older models are often too prescriptive; re-check techniques against your own evals (L3.4).

**Your stack**
Classify Airflow task failure logs into `upstream_late`, `credentials_expired`, `spark_oom`, `sql_compile_error`, `other`. Less effective: "Classify this log." More effective: a system role ("You triage data-pipeline failures for an on-call data engineer"), the log inside `<log>` tags at the top, category definitions inside `<categories>`, the reason ("the label routes the page to the right team, so prefer `other` over guessing"), and the instruction and output format last.

**Diagram 1 (new `SplitCompare`)**: left "less effective" prompt card, right "more effective" card with annotated callouts appearing one by one (role, `<log>` at top, definitions, why, format, query last). Under each, a sample output: left an ambiguous paragraph; right a single label plus a one-line reason.

**Diagram 2 (`LayerStack`, prompt anatomy)**: top to bottom: system (role) · user: long data in tags · instructions with motivation · examples (L3.2) · query and output format. Each layer lights with a one-line rule.

**Exercise**: take one real prompt you use (a skill body, a CLAUDE.md section, or a `claude -p` prompt from L1.9), rewrite it with these rules, and run old and new on five real inputs; note differences (you measure properly in L3.4).

**Self-check**
1. Q: With a 40-page data contract and a question, where does each go? A: The document at the top (in tags), the question and instructions at the end.
2. Q: Why explain the reason behind a rule? A: Claude generalizes from the motivation and applies it to cases the rule didn't name.
3. Q: "Do not use markdown" isn't working. What does the guide suggest? A: Say what to do instead (for example "write in flowing prose paragraphs"), or use XML format indicators, and match your prompt's own style.

**Sources**: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices · https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview

---

#### L3.2 `courses/prompting-and-evals/examples-and-format` — Examples and output format

- **sidebar.order** 2 · **Time** 75 min · **Prereqs** L3.1
- **Description**: Use few-shot examples and format control to get consistent output, without relying on prefill.

**Objectives**
1. Write 3 to 5 relevant, diverse, tagged examples.
2. Control output format with instructions and format indicators on models without prefill.
3. Use Claude to critique and extend an example set.

**Key concepts**
- **Few-shot**: examples are one of the most reliable ways to steer format, tone, and structure; make them relevant (mirror real inputs), diverse (cover edge cases, avoid accidental patterns), and structured (`<example>` inside `<examples>`). 3 to 5 is a good default. Ask Claude to evaluate your examples or generate more.
- **Format**: XML format indicators ("write the summary inside `<summary>` tags"), explicit length and structure, positive instructions.
- **No prefill on current models**: assistant-message prefill returns a 400 on the current model families; use structured outputs (L3.3) or instructions instead.

**Your stack**: generate dbt column descriptions for `schema.yml` from SQL. Three examples: a surrogate key, a currency amount with units, and a nullable timestamp with business meaning; one counter-example of a vague description marked as bad.

**Diagram (`SplitCompare`)**: zero-shot vs 3-shot. Each side shows five runs' outputs as small cards; a "format consistency" bar (illustrative) is low on the left and high on the right. Then an "accidental pattern" step: all three examples are about orders, and the right side starts mentioning orders in an unrelated table; a fourth diverse example fixes it.

**Exercise**: build a 4-example prompt for a recurring documentation task in your repo; run on 10 inputs; ask Claude to critique the example set for diversity and fix one weakness.

**Self-check**
1. Q: Why tag examples? A: So Claude can tell examples from instructions.
2. Q: All your examples come from one domain. What risk? A: Claude picks up unintended patterns from them; make them diverse.
3. Q: How do you force a JSON shape on current models if prefill is gone? A: Structured outputs (`output_config.format` or strict tool use), or clear format instructions.

**Sources**: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices · https://platform.claude.com/docs/en/build-with-claude/structured-outputs

---

#### L3.3 `courses/prompting-and-evals/structured-output` — Structured output

- **sidebar.order** 3 · **Time** 90 min · **Prereqs** L3.2; L2.5 helpful
- **Description**: Get schema-valid JSON from Claude in the API, Claude Code, and the Agent SDK, and validate what schemas can't enforce.

**Objectives**
1. Use JSON outputs (`output_config.format`) and strict tool use, and say when to use each.
2. Use `client.messages.parse()` with a Pydantic model.
3. Design a schema within the supported subset and add validation for unsupported constraints.

**Key concepts**
- **Two modes** (stable on the Claude API, Bedrock, Google Cloud, Foundry): **JSON outputs** via `output_config: {"format": {"type": "json_schema", "schema": {...}}}` (the JSON arrives in a text block); **strict tool use** via `strict: true` on a tool definition (tool names and inputs validated). Use JSON outputs for what Claude says, strict tools for how it calls functions; they combine. The old `output_format` parameter is deprecated.
- **Python helper**: `client.messages.parse(..., output_format=MyPydanticModel)` sends the schema as `output_config.format`, validates, and returns `response.parsed_output`.
- **Supported schema subset**: basic types, scalar `enum`/`const`, `anyOf`/`allOf` (with restrictions), `$ref`/`$defs`, `default`, `required`, some string formats (`date-time`, `date`, `email`, `uri`, `uuid`, …); `additionalProperties` must be `false`; array `minItems` only 0 or 1. **Not supported**: recursive schemas, `oneOf`, `not`, numeric constraints (`minimum`, `maximum`), string length, other array constraints. Unsupported features return a 400; SDK helpers can move constraints into descriptions and validate locally.
- **So validate after**: numeric ranges and business rules belong in Pydantic validators or SQL checks after parsing.
- **Elsewhere**: Claude Code `claude -p --output-format json --json-schema` → `structured_output` (L1.9); dynamic workflow `agent(prompt, {schema})` (L1.7); the Agent SDK has structured outputs too (link). Citations can't be combined with `output_config.format`.

**Your stack**: extract a `DataContract` (table, owner, `freshness_sla_hours`, columns with name, type, nullable, pii) from messy contract markdown files; Pydantic validates `freshness_sla_hours` between 1 and 168 (not enforceable in the schema); valid rows load into a Snowflake table, invalid ones go to a review list.

**Diagram (`PipelineFlow`)**: messy doc → Claude with schema constraint (a stencil icon) → JSON → Pydantic validation gate (range check) → split: valid → warehouse table; invalid → review queue. A side note on the stencil: "guarantees shape, not truth".

**Exercise**: run `claude -p` with `--json-schema` over 10 Terraform module READMEs (or dbt model docs) in your repo to extract inputs and outputs into JSON; validate with a small Pydantic script; count failures and why.

**Self-check**
1. Q: Your schema has `"minimum": 1`. What happens? A: Numeric constraints aren't supported: the API returns a 400 unless an SDK helper moves the constraint into the description; validate the range after parsing.
2. Q: Does structured output guarantee the extracted values are correct? A: No. It guarantees the shape; correctness needs validation and evals.
3. Q: Where is the JSON when you use `--json-schema` in Claude Code? A: In `structured_output` of the `--output-format json` result.

**Sources**: https://platform.claude.com/docs/en/build-with-claude/structured-outputs · https://code.claude.com/docs/en/headless · https://code.claude.com/docs/en/workflows · https://code.claude.com/docs/en/agent-sdk/structured-outputs **[VERIFY]**

---

#### L3.4 `courses/prompting-and-evals/success-criteria-and-evals` — Success criteria and your first eval

- **sidebar.order** 4 · **Time** 120 min · **Prereqs** L3.1 to L3.3
- **Description**: Define measurable success criteria and build a code-graded eval that tells you whether a prompt change helped.

**Objectives**
1. Write specific, measurable, achievable, relevant success criteria for an LLM task.
2. Build a labeled dataset from real cases, including edge cases.
3. Write and run a code-graded eval comparing two prompt versions.

**Key concepts**
- **Before prompt engineering**: have clear success criteria, a way to test against them empirically, and a first draft prompt.
- **Good criteria**: specific ("accurate classification", not "good performance"), measurable (metrics or defined scales), achievable (grounded in benchmarks or experiments), relevant. Common dimensions: task fidelity, consistency, relevance and coherence, tone, privacy, context use, latency, price; most tasks need several.
- **Eval design**: task-specific (mirror the real distribution, include edge cases: irrelevant, overly long, ambiguous inputs); automate grading where possible; prefer volume over quality (many automatically graded cases beat a few hand-graded ones).
- **Grading methods**: code-based (fastest and most reliable, scalable; exact or string match, embedding similarity, ROUGE-L; lacks nuance), human (most flexible, slow and expensive; avoid if possible), LLM-based (fast and flexible; test reliability first, L3.5).
- **Practice** (not a doc quote): keep a held-out set you don't tune against, and record score, cost, and prompt version per run.

**Your stack**: the Airflow failure classifier from L3.1. Dataset: 60 to 100 historical failures labeled by you (include long logs, logs with two errors, and non-English messages if you have them). Grader: exact match on the label; report accuracy and a confusion matrix per category; run v1 and v2 prompts.

**Diagram 1 (`PipelineFlow`, loop variant)**: dataset (labeled cases) → run prompt vN → outputs → grader (code) → score card (accuracy, per-class) → "change one thing" → back to run. A held-out box sits aside, used only at the end.

**Diagram 2 (`ComparisonMatrix`)**: grading methods × speed, cost, nuance, scalability, best for.

**Exercise**: build the dataset from your own logs (CI failures from GitHub Actions or Airflow), write a Python eval script with exact-match grading, run two prompt versions, and record results in a table.

**Self-check**
1. Q: Rewrite "the summaries should be good" as a criterion. A: For example "ROUGE-L ≥ 0.4 against reference summaries and no PHI in 100% of 200 test cases" (any specific, measurable version).
2. Q: Why prefer 500 auto-graded cases over 50 hand-graded ones? A: Volume with automated grading gives more signal per hour and catches more edge cases, per the docs' principle.
3. Q: When is code-based grading the wrong tool? A: When the judgment needs nuance (tone, faithfulness of an explanation) that rules can't capture; use an LLM grader with a rubric.

**Sources**: https://platform.claude.com/docs/en/test-and-evaluate/develop-tests · https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview

---

#### L3.5 `courses/prompting-and-evals/llm-as-judge` — LLM-as-judge

- **sidebar.order** 5 · **Time** 90 min · **Prereqs** L3.4
- **Description**: Grade nuanced outputs with a model judge you can trust: rubrics, constrained verdicts, reasoning, and calibration.

**Objectives**
1. Write a detailed rubric and a judge prompt with a constrained output.
2. Run a judge with thinking on, using a different model than the generator.
3. Calibrate the judge against your own labels before scaling.

**Key concepts** (develop-tests page)
- **Detailed, clear rubrics** (for example "the answer must mention X in the first sentence; otherwise incorrect"); one criterion may need several rubrics.
- **Be empirical or specific**: output only `correct`/`incorrect` or a 1 to 5 score, so results parse and aggregate.
- **Encourage reasoning**: use a grader with thinking on so it reasons before scoring.
- **Separate the judge**: generally evaluate with a different model from the one that generated the output; wrap the evaluated text in tags (`<response>…</response>`); validate the judge's output format in code.
- **Calibrate** (practice): grade 30 to 50 cases yourself, measure agreement with the judge, fix the rubric where they disagree, then scale.

**Your stack**: judge whether a generated dbt model description is faithful to the SQL (mentions grain, filters, and joins correctly). Generator: Sonnet 5.5; judge: Opus 5.5 with a rubric of four binary checks; final verdict `correct` only if all pass.

**Diagram (`SequenceFlow`)**: generator output → judge prompt (rubric + `<response>` tags) → judge thinking (a collapsed "reasoning" block) → verdict `incorrect: misses the dedup filter` → parser (rejects malformed verdicts) → aggregate. Second panel: a calibration table (illustrative) with judge vs your labels and an agreement percentage rising after one rubric fix.

**Exercise**: write a judge for one nuanced output from your work (for example PR risk summaries from L1.9); hand-label 30 cases; measure agreement; revise the rubric once; re-measure.

**Self-check**
1. Q: Why constrain the judge to `correct`/`incorrect`? A: Purely qualitative judgments are hard to assess quickly and at scale; constrained output parses and aggregates reliably.
2. Q: Why use a different model as the judge? A: The docs recommend it as best practice, to avoid grading output with the same model that produced it.
3. Q: What do you do before running the judge on 2,000 cases? A: Check its reliability: compare with your own labels on a sample and fix the rubric.

**Sources**: https://platform.claude.com/docs/en/test-and-evaluate/develop-tests

---

#### L3.6 `courses/prompting-and-evals/eval-your-claude-setup` — Capstone: evaluate your skills with `claude plugin eval`

- **sidebar.order** 6 · **Time** 150 min · **Prereqs** L3.4, L3.5, L1.3
- **Description**: Measure whether your skills actually trigger and help, against a no-plugin baseline, and gate changes in CI.

**Objectives**
1. Create an eval suite for a skill with `claude plugin eval init` or by hand.
2. Choose graders (deterministic and judge) and read the with/without/Δ report.
3. Fix a skill based on eval results and re-run.

**Key concepts**
- **What it does**: `claude plugin eval` runs a plugin (including a skills-directory plugin) against cases; each case is a realistic prompt plus graders. Each run is a fresh, isolated non-interactive session with only your plugin loaded.
- **Layout**: `evals/<case>/prompt.md` (the user message; frontmatter sets run limits and allowed tools) and `evals/<case>/graders/*.md` (frontmatter `type`, optional `weight` and `arm`; body is a rubric or pattern).
- **Grader types**: `regex`, `tool_used`, `tool_order`, `file_exists` (computed from transcript and files, free), `llm` and `baseline` (judge model calls, cost).
- **Scoring**: each case runs 3 times by default; a run's score is the (weighted) fraction of graders passed; a case passes at `--threshold` (default 1.0). A **no-plugin baseline** runs the same cases without the plugin: `WITH`, `W/OUT`, and `Δ` columns show what the plugin contributes; an HTML report shows each grader's verdict.
- **Most common first finding**: Δ near zero with a failing `tool_used: Skill` grader, meaning Claude isn't choosing the skill on natural phrasing; fix the skill's `description` and re-run.
- **Cost**: every run and judge call is a real model call; roughly cases × runs × 2 arms, plus judge calls.
- **Alternative**: the skill-creator plugin runs a similar comparison with its own `evals/evals.json` format.
- **[VERIFY at build time]**: exact `prompt.md` frontmatter keys and CLI options (`--threshold`, CI flags) from the page before printing commands.

**Your stack and the hub**
- **Live example (this hub)**: evaluate the hub's `journal` skill. Cases: "we just finished adding the hooks lesson, wrap up" (should trigger), "what's in the decisions log?" (should not trigger). Graders: `tool_used` Skill; `file_exists` a new `src/content/docs/journal/*.md`; `llm` rubric "the entry has the five sections Goal, What we did, Claude features used, Problems and fixes, Next".
- In your infra repo: evaluate `/pr-risk` from L1.3.

**Diagram (`FanOut`, eval variant)**: each case node fans to 3 "with plugin" runs and 3 "without" runs; each run passes through grader chips (free ones grey, judge ones gold); scores fan in to a results table with `WITH`, `W/OUT`, `Δ`, `COST`. Then a "fix description" step: the `tool_used` chip flips from red to green on re-run and Δ rises.

**Exercise**: write 3 cases for one of your own skills (two should-trigger, one should-not), run the suite, fix the weakest thing, re-run, and record Δ and cost.

**Self-check**
1. Q: Δ is near zero and the `tool_used: Skill` grader fails. What is wrong? A: Claude isn't choosing the skill on natural phrasing; improve its `description`.
2. Q: Which grader types cost nothing extra? A: `regex`, `tool_used`, `tool_order`, `file_exists`.
3. Q: What does the without-arm tell you? A: How well Claude does with no plugin, so Δ shows what the plugin actually adds.

**Sources**: https://code.claude.com/docs/en/plugin-evals · https://code.claude.com/docs/en/skills

---

### Track 4: Models, tokens, and cost (`models-tokens-cost`)

Every number in this track (prices, limits, defaults, TTLs) was read from the docs on 2026-11-29. Pages show the "checked on" date next to each table and link its source, because these values change most often (see section 0).

#### L4.1 `courses/models-tokens-cost/model-family` — The model family and when to use each

- **sidebar.order** 1 · **Time** 75 min · **Prereqs** L0.4
- **Description**: Know the current Claude models, what each is for, what each costs, and how to pin and look up a model.

**Objectives**
1. Name the four current models and match each to a data workload.
2. Read the model comparison table: latency, price, default effort, context window, max output.
3. Pin a model ID and look up a model's capabilities with the Models API.

**Key concepts**
- **The current lineup** (models overview): **Claude Fable 5.2** (`claude-fable-5-2`) for demanding reasoning and long-horizon agentic work, or when Opus 5.5 at higher effort still falls short on your evals; **Claude Opus 5.5** (`claude-opus-5-5`) for long-running agentic coding and knowledge work, and the recommended starting point "for most workloads"; **Claude Sonnet 5.5** (`claude-sonnet-5-5`), the best combination of speed and intelligence; **Claude Haiku 5.5** (`claude-haiku-5-5`) for high-volume, latency-sensitive tasks such as classification, extraction, and routing. Claude Mythos 5.2 exists with limited availability (verified organizations only).
- **Shared specs**: all four take text and image input, support tool use, have a 1M-token context window and 128K max output, and a reliable knowledge cutoff of June 2026. Comparative latency: Fable and Opus moderate, Sonnet fast, Haiku fastest.
- **List prices** (per million tokens, input / output): Fable 5.2 $8 / $40; Opus 5.5 $4 / $20; Sonnet 5.5 $2 / $10; Haiku 5.5 $0.10 / $0.50 for prompts up to 100,000 tokens and $0.50 / $2.50 above. Full pricing is L4.7.
- **API default effort**: Fable 5.2 `high`, Opus 5.5 `medium`, Sonnet 5.5 `high`, Haiku 5.5 `medium`. Thinking is adaptive on all four (always on for Fable and Opus).
- **IDs and versions**: every model ID is a pinned snapshot, including dateless IDs like `claude-opus-5-5`; never append a date. Claude Code aliases (`opus`, `sonnet`, `haiku`, `fable`, `opusplan`) resolve to these on the Anthropic API (L0.4). Retirement dates are published (for example Opus 5.5 "not sooner than September 22, 2027").
- **Models API**: `GET /v1/models` returns `max_input_tokens`, `max_tokens`, and a `capabilities` object (for example whether a model accepts `thinking: {type: "disabled"}`), so code can check instead of hard-coding.
- **Tokenizer note**: Claude Opus 4.7 and later models use a tokenizer that produces about 30% more tokens for the same text than earlier models; recount when you move from an older model (L4.4).

**Your stack**
- Haiku 5.5: classify 200,000 Airflow task log tails into failure categories each night; extract fields from vendor contract PDFs.
- Sonnet 5.5: review a dbt PR, write tests for a Spark transformation, everyday agentic coding.
- Opus 5.5: the default for Claude Code work in your infrastructure repo; Terraform refactors and multi-step agent tasks.
- Fable 5.2: a long, hard investigation (for example tracing a data-quality regression across dbt, Airflow, and Snowflake history) where Opus at higher effort fell short.

**Diagram (`ComparisonMatrix`)**
- Columns: Fable 5.2 · Opus 5.5 · Sonnet 5.5 · Haiku 5.5. Rows: "For", "Latency", "Input / output $ per MTok", "API default effort", "Thinking", "Context / max output", "API ID".
- Animation: highlight one column at a time with a data-workload chip dropping onto it (from "Your stack"); then a "price ladder" row draws four horizontal bars scaled to output price ($40, $20, $10, $0.50) so the 80x spread between Fable and Haiku is visible.
- Notice: the ladder is steep; the cheapest model that passes your eval is the right one, which is why L4.8 measures rather than guesses.

**Exercise**
1. In your infrastructure repo, list five recurring Claude tasks you run (in Claude Code, CI, or scripts) and assign each a first-choice model with one sentence of reasoning.
2. Call the Models API once (`curl https://api.anthropic.com/v1/models` with your key, or the SDK's `client.models.list()`) and record `max_input_tokens` and `max_tokens` for the four models.
3. Keep the list; L4.8 tests two of the assignments.

**Self-check**
1. Q: Which model does the docs page tell you to start with if unsure, and when do you move up to Fable 5.2? A: Claude Opus 5.5; move to Fable 5.2 for demanding reasoning and long-horizon agentic work, or when your evals on Opus 5.5 at higher effort still fall short.
2. Q: What does a request to Opus 5.5 run at if you omit `effort`? A: `medium` (Opus 5.5's API default; Sonnet 5.5 and Fable 5.2 default to `high`).
3. Q: Why should you not reuse token counts measured on an older model? A: Opus 4.7 and later models use a tokenizer that produces about 30% more tokens for the same text.

**Sources**: https://platform.claude.com/docs/en/about-claude/models/overview · https://platform.claude.com/docs/en/about-claude/pricing · https://code.claude.com/docs/en/model-config

---

#### L4.2 `courses/models-tokens-cost/effort-and-thinking` — Effort and thinking: the API vs Claude Code

- **sidebar.order** 2 · **Time** 90 min · **Prereqs** L0.4, L4.1
- **Description**: Control reasoning depth and token spend with effort and thinking settings, and know where the API and Claude Code behave differently.

**Objectives**
1. Set `output_config.effort` on an API request and predict which tokens it affects.
2. Explain adaptive thinking, thinking display, and how thinking is billed.
3. List three differences between effort in the API and in Claude Code.
4. Change effort mid-conversation without breaking the prompt cache, where supported.

**Key concepts**
- **Effort (API)**: set `output_config: {"effort": "low" | "medium" | "high" | "xhigh" | "max"}`; omitting it applies the model default (`high` on most models, `medium` on Opus 5.5 and Haiku 5.5). Effort affects **all** output tokens: text, tool calls and their arguments, and thinking. Lower effort means fewer, terser tool calls and less preamble; it is a behavioural signal, not a hard token budget.
- **Levels** (effort page): `max` absolute maximum capability; `xhigh` for long-running agentic and coding work (over 30 minutes, token budgets in the millions); `high` complex reasoning and agentic tasks; `medium` balanced; `low` simpler tasks needing speed and low cost, such as subagents. All five are available on Fable 5.2, Opus 5.5, Sonnet 5.5, and Haiku 5.5.
- **Per-model guidance**: Opus 5.5 defaults to `medium` (one level below Opus 5), run your own effort sweep; Sonnet 5.5 start at `high`, or `medium` for well-specified agentic coding and `medium`/`low` for chat; Haiku 5.5 start at `medium`, `low` for simple high-volume requests; Fable 5.2 start at `high`, use `xhigh` only where a gain is measured, keep `max` for measuring the ceiling. At high effort set a large `max_tokens`: it is a hard limit on thinking plus reply.
- **Thinking (API)**: on Claude 5 models thinking is on without configuration (adaptive: the model decides when and how much). `display` defaults to `"omitted"` (empty thinking text, faster first text token); `"summarized"` returns a readable summary; `"updates"` (beta header `thinking-display-updates-2026-08-18`) returns short progress notes between tool calls. Thinking tokens are **billed as output** even when not returned, and count toward `max_tokens`. Turning thinking off: Opus 5.5 and Fable models can't (`disabled` returns a 400); Sonnet 5.5 uses `thinking: {"type": "between_tools"}` at `high` or below; Haiku 5.5 accepts `disabled` at `high` or below. `budget_tokens` is not accepted on current models.
- **Changing effort mid-conversation**: a new top-level `effort` on the next request can invalidate cached message blocks; current models support a per-message effort change via a `system` message with `output_config` that preserves the cache (see the effort-per-message page).
- **Claude Code differences** (from L0.4 and the caching page): (1) defaults: Claude Code runs Fable 5.2, Opus 5.5, Sonnet 5.5, and Haiku 5.5 at `medium`, while the API defaults Fable 5.2 and Sonnet 5.5 to `high`; (2) control surface: `/effort`, `--effort`, `CLAUDE_CODE_EFFORT_LEVEL`, `effortLevel` setting, and per-skill/subagent `effort` frontmatter instead of a request field; (3) `ultrathink` raises one turn; (4) changing effort with an API key or subscription keeps the cache on Fable 5.1 and later, Opus 5.5, Sonnet 5.5, and Haiku 5.5 (on other models and providers it invalidates it); (5) `/effort ultracode` is a separate switch for automatic workflows.

**Your stack**
A dbt column-description generator called through the API: run Haiku 5.5 at `low` and `medium` and Sonnet 5.5 at `medium` on the same 30 models; compare output tokens (from `usage.output_tokens`, which includes thinking) and quality with your L3.5 judge.

**Diagram 1 (`SplitCompare`)**
- Left "Claude API", right "Claude Code". Rows animate in one at a time, each row a pair of cards: "Where you set it" (`output_config.effort` vs `/effort`, flag, env, settings, frontmatter); "Default for Sonnet 5.5" (`high` vs `medium`); "One-turn boost" (per-message effort vs `ultrathink`); "Turn thinking off?" (per model table vs "not on 5.5 models or Fable"); "Change mid-session" (per-message effort keeps cache vs keeps cache on current models with API key or subscription).
- Notice: same models, different defaults and controls; never copy an effort setting from one surface to the other without checking.

**Diagram 2 (`DialSelector`, slider variant, reused from L0.4)** with a toggle "API defaults / Claude Code defaults" that moves a small "default" marker per model: Sonnet 5.5's marker jumps from `high` (API) to `medium` (Claude Code).

**Exercise**
1. With the Python SDK, send the same request to Sonnet 5.5 at three effort levels (`low`, `medium`, `high`) for 10 inputs from your work (for example short SQL explanations). Record `usage.output_tokens` and your judge's score for each.
2. Repeat one request with `thinking: {"type": "adaptive", "display": "summarized"}` and read the summary.
3. Write down the lowest effort that held quality; that is your setting for this task.

**Self-check**
1. Q: Does lowering effort only shorten thinking? A: No. It affects all output tokens, including text and tool calls (fewer, terser calls).
2. Q: You set `display: "omitted"`. Are thinking tokens still billed? A: Yes. Thinking tokens are billed as output even when the text isn't returned.
3. Q: Sonnet 5.5 at default settings: what effort runs in the API and in Claude Code? A: `high` in the API; `medium` in Claude Code.

**Sources**: https://platform.claude.com/docs/en/build-with-claude/effort · https://platform.claude.com/docs/en/build-with-claude/thinking · https://code.claude.com/docs/en/model-config · https://code.claude.com/docs/en/prompt-caching · https://platform.claude.com/docs/en/build-with-claude/effort-per-message **[VERIFY: per-message effort page linked, not read]**

---

#### L4.3 `courses/models-tokens-cost/context-windows` — Context windows

- **sidebar.order** 3 · **Time** 75 min · **Prereqs** L0.2, L4.1
- **Description**: Know what counts toward a model's context window, what happens at the limit, and why "it fits" is not the same as "it works".

**Objectives**
1. List everything in an API request that counts toward the context window.
2. Predict the API's behaviour when input alone, or input plus `max_tokens`, exceeds the window.
3. Choose between compaction, context editing, and retrieval for a large-context task.

**Key concepts**
- **Sizes**: 1M tokens on Fable 5.x, Mythos 5.x, Opus 5.5/5/4.8/4.7/4.6, Sonnet 5.5/5/4.6, and Haiku 5.5; 200K on other models. 1M is the default (no beta header) and billed at standard prices, except Haiku 5.5 prompts over 100,000 tokens. Max output per request 128K. Up to 600 images or PDF pages per request.
- **What counts**: system prompt, every message (including tool results, images, documents), tool definitions, and the output for the turn including thinking. With caching, input splits into `input_tokens`, `cache_read_input_tokens`, and `cache_creation_input_tokens`; all three count. Cached prefixes still occupy the window: caching changes the price, not the space.
- **Thinking across turns**: on current models (Opus 4.5 and later, Sonnet 4.6 and later, Haiku 5.5, Fable, Mythos) the API keeps previous thinking blocks, and they count as input on later turns; older models strip them.
- **Context rot**: as token count grows, accuracy and recall degrade, so curating what's in context matters as much as available space.
- **At the limit**: input alone over the window → 400 `invalid_request_error` ("prompt is too long"). On Claude 4.5 and newer, input plus `max_tokens` over the window is accepted, and generation that hits the limit stops with `stop_reason: "model_context_window_exceeded"`.
- **Managing it**: server-side compaction (beta, Claude 4.6 and later) summarizes earlier context; context editing clears old tool results or thinking blocks; tool search defers tool definitions; Claude Code does its own auto-compaction (L0.2).
- **Context awareness** (a running "tokens remaining" signal) exists only on Sonnet 4.5 and Haiku 4.5; for current models use task budgets (beta) instead.

**Your stack**
A dbt `manifest.json` for a 1,500-model project can be several hundred thousand tokens. It fits in 1M, but asking about one model with the whole manifest in context costs input on every turn and dilutes attention. Better: extract the model's node and its parents/children (as your L2.4 catalog tool does) and send that.

**Diagram (`ContextMeter`, API variant)**
- One meter labelled "1,000,000 tokens". Steps: tool definitions (small) → system prompt → documents (a large `manifest.json` block) → conversation turns (with previous thinking blocks shaded, "kept on current models") → this turn's output and thinking (growing from the right edge toward the end).
- Branch A: the input block alone crosses the end line → red banner "400 prompt is too long".
- Branch B: input fits but output grows into the limit → amber banner "stop_reason: model_context_window_exceeded".
- Final step "curated": the manifest block is replaced by a small "model + lineage" block and the meter drops.
- Notice: output and thinking share the window with input; the cheapest fix is usually sending less.

**Exercise**
1. Count tokens for one real large input from your stack (a `manifest.json`, a long Terraform plan, a big log) with `client.messages.count_tokens(...)` on Opus 5.5.
2. Count the curated version (only the relevant part) and compute the per-turn saving.

**Self-check**
1. Q: Do cached tokens count toward the context window? A: Yes. Caching changes what you pay, not whether they count.
2. Q: Your input is 990K tokens and `max_tokens` is 64K on Opus 5.5. What happens? A: The API accepts it; if generation reaches the window limit it stops with `stop_reason: "model_context_window_exceeded"`.
3. Q: Name two ways to keep a long agent conversation inside the window via the API. A: Server-side compaction and context editing (clearing old tool results or thinking blocks); also sending less (retrieval, tool search).

**Sources**: https://platform.claude.com/docs/en/build-with-claude/context-windows · https://platform.claude.com/docs/en/build-with-claude/token-counting · https://platform.claude.com/docs/en/about-claude/pricing

---

#### L4.4 `courses/models-tokens-cost/tokens-in-claude-code` — Where tokens go in a Claude Code session

- **sidebar.order** 4 · **Time** 90 min · **Prereqs** L0.2 (can be taken any time after Track 0)
- **Description**: Read `/usage`, `/context`, and the cache line to see where a session's tokens go, and fix the patterns that make usage climb.

**Objectives**
1. Read the `/usage` Session block (cost estimate, tokens by model, cache line) and the plan usage breakdown.
2. Explain the six reasons usage climbs in a long session.
3. Apply two fixes recommended by `/usage` and measure the difference.

**Key concepts**
- **Every request re-sends the conversation**. Each turn, and each batch of tool results, is a new request carrying the full context; prompt caching makes the re-read cheap while the cache is warm (L4.5).
- **`/usage`** (`/cost` and `/stats` are aliases). The **Session** block shows an estimated cost computed locally at list price (or your organization's `modelPricing` rates), API and wall durations, and tokens by model split into input, output, cache read, and cache write. It resets on `/clear`. It's meant for API users; subscribers see plan usage bars, activity stats, and a breakdown on the same screen.
- **`Prompt cache (main)` line**: request count, share of input from cache, misses (with a likely cause when known, such as "tool definitions changed"), expected rebuilds (compaction), and whether the cache is warm (with TTL). Main conversation only.
- **Plan usage breakdown** (Pro, Max, Ultra, Team, Enterprise): usage attributed to skills, subagents, plugins, and individual MCP servers; recommendations for behaviours behind at least 10% of recent usage (for example "Trim CLAUDE.md · 49k tokens per request"); press `f` to have Claude Code apply the ones it can; `d`/`w` switch 24 hours vs 7 days; a Loops section lists the heaviest `/loop` tasks.
- **Other views**: `/context` (what fills the window now, L0.2); the spinner's token count (output of the current turn only); `/insights` (an HTML report on how you work); the status line can show cost and context.
- **Why usage climbs** (costs page): long context re-read every request; cache misses after a break longer than the TTL; session-scoped scheduled tasks firing while idle; goal check-ins; subagents and workflow agents each sending their own requests; agent teammates; and `/compact` itself reading the whole conversation. Background features (session recap, idle compaction, prompt suggestions) also use some tokens.
- **Limits by plan**: subscriptions have a rolling five-hour window and a weekly window (on Team and Enterprise, a per-seat allowance shared with chat and Cowork); usage credits (`/usage-credits`) let you continue past the limit. API organizations see spend in the Console Cost page and set workspace spend limits.
- **Fixes**: `/clear` between unrelated tasks; `/compact <focus>` at natural breaks; pick model and effort at the start and keep them (switching invalidates the cache); move specialist instructions from CLAUDE.md into skills; delegate verbose work to subagents with a small model; prefer CLI tools over MCP where both exist; preprocess output with hooks (for example keep the last 100 lines of test output).
- **Reference numbers**: across enterprise deployments, about $13 per developer per active day and $150 to $250 per month, under $30 per active day for 90% of users (costs page).

**Your stack and the hub**
In a day-long session in your infrastructure repo you ran a `/loop 5m` CI watcher over lunch and two Explore subagents. `/usage` attributes 30% to the loop and recommends compacting before stepping away. In this hub, `/usage` attribution separates the `doc-scout`, `course-planner`, and `page-builder` shares, which shows whether Sonnet scouts are actually cheaper per topic than an Opus planner fetching docs itself.

**Diagram (`Timeline`, lanes variant)**
- Lane "Requests": vertical bars per request; each bar is split into cache read (green, large), cache write (amber), and new input (blue, small); output dots on top.
- Events in order: morning turns (mostly green); a model switch (one tall amber bar: cache rebuilt); lunch break longer than the TTL (next bar fully amber: cache miss); a `/loop 5m` lane emitting small full-context bars while you're away; two subagent bursts on a separate "Subagents" lane; `/compact` (one tall bar reading everything, then much shorter bars after).
- Side panel: the `/usage` Session block and `Prompt cache (main)` line updating as the timeline plays.
- Notice: the cost of a one-line question depends on everything before it; idle features still spend.

**Exercise**
1. At the end of a real work session, run `/usage` and copy the Session block and the cache line into a note. If you're on a paid plan, read the breakdown and its recommendations.
2. Apply two recommendations (or two fixes from the list) in your next session and compare the same numbers.
3. Run `/insights` once and note one suggestion.

**Self-check**
1. Q: Which command shows session cost, and what are its aliases? A: `/usage`; `/cost` and `/stats` are aliases.
2. Q: You return from a two-hour break on an API key and ask a one-line question. Why is it expensive? A: The cache (five-minute TTL on API keys) expired, so the whole context is reprocessed and re-cached.
3. Q: Does the spinner's token count include your context? A: No. It counts only the output the current turn has produced.

**Sources**: https://code.claude.com/docs/en/costs · https://code.claude.com/docs/en/commands · https://code.claude.com/docs/en/prompt-caching · https://code.claude.com/docs/en/context-window

---

#### L4.5 `courses/models-tokens-cost/prompt-caching` — Prompt caching in Claude Code and the API

- **sidebar.order** 5 · **Time** 105 min · **Prereqs** L4.4
- **Description**: Understand prefix caching well enough to keep Claude Code sessions warm and to design API requests that hit the cache.

**Objectives**
1. Explain prefix matching and the tools → system → messages order.
2. List the Claude Code actions that invalidate the cache and those that keep it.
3. Add caching to an API request and verify hits from the `usage` fields.
4. Compute when a 5-minute or 1-hour cache write pays off.

**Key concepts**
- **Prefix match**: the API caches by matching the start of a request against recently processed content; the match is exact, so a change anywhere recomputes everything after it. Render order is `tools` → `system` → `messages`.
- **In Claude Code** (automatic): layers are system prompt (core instructions and tool definitions), project context (CLAUDE.md, auto memory, unscoped rules), then conversation. **Invalidates**: switching models (each model has its own cache; `opusplan` toggles count), changing effort on most models (kept on Fable 5.1 and later, Opus 5.5, Sonnet 5.5, Haiku 5.5 with an API key or subscription), toggling fast mode, connecting or removing an MCP server when tools load upfront (not with tool search, the default), plugins that add MCP servers, denying a whole tool when tool search is off, compaction, removing many old images, and upgrading Claude Code. **Keeps**: editing repo files, editing CLAUDE.md mid-session (reloaded only on `/clear`, `/compact`, or restart), permission mode changes, output style changes, invoking skills, `/recap`, `/rewind`, spawning a subagent.
- **TTL in Claude Code**: one hour for the main conversation on a subscription within plan usage; five minutes on API keys, cloud providers, and usage credits; five minutes for subagents, workflows, and compaction requests. Override with `promptCacheTtl` and `subagentPromptCacheTtl` (`5m` or `1h`). The cache is effectively scoped to one machine and directory. Check with the `/usage` cache line (L4.4).
- **In the API**: automatic caching with one top-level `cache_control: {"type": "ephemeral"}`, or explicit breakpoints on blocks (up to 4). Minimum cacheable prefix: 512 tokens on Opus 5.5, Sonnet 5.5, Haiku 5.5, and Fable 5.x (shorter prefixes silently don't cache). TTL 5 minutes by default (refreshed on each hit), or `"ttl": "1h"`. Changing thinking settings or `output_config.effort` invalidates cached message blocks.
- **Prices** (multipliers on base input): 5-minute write 1.25x, 1-hour write 2x, read 0.1x on most models but 0.05x on Opus 5.5 and Sonnet 5.5 and 0.025x on Fable 5.2. A 5-minute write pays off after one read; a 1-hour write after two. Cache reads don't count toward ITPM rate limits (L4.6).
- **Verify**: `usage.cache_read_input_tokens > 0` means a hit; both cache fields at 0 usually means the prefix was under the minimum. Silent invalidators: timestamps or request IDs in the system prompt, unsorted JSON, a varying tool list.
- **Isolation**: caches are never shared between organizations, and on the Claude API are isolated per workspace.

**Your stack**
A nightly classification job sends a 6,000-token taxonomy and instructions as the system prompt with 50,000 short feedback rows. With caching on Sonnet 5.5, the taxonomy is written once per TTL window and then read at 0.05x. Putting `run_date={{ ds }}` in the system prompt would break every request's prefix; it belongs in the user message after the breakpoint.

**Diagram 1 (`LayerStack`, reveal variant)**: three cache layers (system prompt and tools · project context · conversation). Animate four turns as growing bars: turns 2 and 3 read the prefix (green) and process only the new exchange; turn 4 shows a "model switch" chip and the whole bar turns amber. Then a column of "keeps cache" chips (edit file, edit CLAUDE.md, skill, rewind, subagent) bounces off the stack while "invalidates" chips (model switch, effort on older models, MCP connect without tool search, compaction) crack it.

**Diagram 2 (new `CostCalculator`, preset "caching")**: inputs prefilled for the nightly job (model Sonnet 5.5, 6,000-token cached prefix, 50,000 requests, 200 input and 20 output tokens per row, TTL 5 m vs 1 h); outputs cost with and without caching and the break-even read count.

**Exercise**
1. In Claude Code, note the `/usage` cache line, switch model mid-task once on purpose, and watch the miss appear.
2. In Python, send three requests with a stable 1,000-token system prompt and top-level `cache_control`; print `cache_creation_input_tokens` and `cache_read_input_tokens` each time. Add a timestamp to the system prompt and repeat to see the hits disappear.

**Self-check**
1. Q: You edit CLAUDE.md mid-session. Does it invalidate the cache, and does Claude see the edit? A: Neither, until `/clear`, `/compact`, or a restart reloads it; the cached prefix stays intact.
2. Q: How many reads does a 1-hour cache write need to pay off? A: Two (a 2x write vs 0.1x reads on most models).
3. Q: Both cache fields are 0 on every request with a 300-token system prompt on Opus 5.5. Why? A: The prefix is under the 512-token minimum, so it isn't cached (and no error is returned).

**Sources**: https://code.claude.com/docs/en/prompt-caching · https://platform.claude.com/docs/en/build-with-claude/prompt-caching · https://platform.claude.com/docs/en/about-claude/pricing · https://code.claude.com/docs/en/costs

---

#### L4.6 `courses/models-tokens-cost/batch-and-rate-limits` — Batch processing and rate limits

- **sidebar.order** 6 · **Time** 90 min · **Prereqs** L4.5
- **Description**: Halve the price of non-urgent work with the Message Batches API, and design jobs that stay inside rate and spend limits.

**Objectives**
1. Describe the Message Batches lifecycle and its limits.
2. Name the three per-model rate limits and explain cache-aware ITPM.
3. Tell a rate limit, a ramp limit, a tier spend cap, and your own spend limit apart from the error you get.

**Key concepts**
- **Message Batches**: asynchronous processing at **50% off** input and output. A batch holds up to 100,000 requests or 256 MB, whichever comes first. Most finish within an hour; results are available when all requests finish or after 24 hours; requests not processed within 24 hours expire. Results stay downloadable for 29 days. `processing_status` goes `in_progress` → `ended`; each result is `succeeded`, `errored`, `canceled`, or `expired`, and results come back in any order, so key them by `custom_id`. Batch and caching discounts stack; the docs suggest the 1-hour cache TTL for batches with shared context. Fast mode is not available with batches. Batches are on the Claude API, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed), and are not ZDR-eligible.
- **Rate limits**: per model class, in requests per minute (RPM), input tokens per minute (ITPM), and output tokens per minute (OTPM), set by usage tier and enforced with a token bucket (continuous refill). Example, Start tier: Opus 5.5, Sonnet 5.5, Haiku 5.5 each 4,000 RPM, 2,000,000 ITPM, 400,000 OTPM; Fable 5.2 4,000 RPM, 500,000 ITPM, 100,000 OTPM.
- **Cache-aware ITPM**: only uncached input (`input_tokens` + `cache_creation_input_tokens`) counts; `cache_read_input_tokens` doesn't. With 2M ITPM and an 80% hit rate you can process about 10M total input tokens per minute. OTPM counts actual output; `max_tokens` doesn't count against it.
- **Ramp limits**: a sharp rise in usage can return 429 even under your limits (`error.details.error_code: "ramp_limit_exceeded"`); grow traffic by about one step per minute and spread bulk jobs. Batches aren't subject to ramp limits.
- **Spend**: tier monthly caps (Start $500, Build $1,000, Scale $200,000; Custom has none). Hitting the cap returns 429 `rate_limit_error` with `error_code: "enforced_spend_limit_reached"` and **no** `retry-after` (retries fail until next month or a tier increase). A spend limit you set yourself returns **400** `invalid_request_error`. Workspaces can have lower limits.
- **Headers**: `retry-after`, and `anthropic-ratelimit-{requests,tokens,input-tokens,output-tokens}-{limit,remaining,reset}`.
- **Batch API limits** are separate (for example Start tier: 1,000 RPM, 200,000 batch requests in the processing queue, 100,000 per batch).
- **Claude Code teams**: the costs page suggests per-user TPM/RPM by team size (for example 200k to 300k TPM per user for 1 to 5 users).

**Your stack**
Backfill descriptions for 40,000 Snowflake columns: as synchronous calls it would hit OTPM and ramp limits and cost full price; as one batch of 40,000 requests with a cached instructions prefix (1-hour TTL), it costs half, isn't ramp-limited, and an Airflow DAG polls `processing_status` hourly and loads results by `custom_id`.

**Diagram 1 (`Timeline`, lanes variant)**: lane "ITPM bucket" as a level that drains with each request and refills continuously; requests drawn as drops; cached reads drawn as hollow drops that don't drain the bucket. A burst step triggers a 429 marker labelled "ramp_limit_exceeded"; a smoother ramp passes. A separate lane shows a batch: submit → `in_progress` → `ended` (under an hour) with a 24-hour expiry line and a 29-day results line.

**Diagram 2 (`ComparisonMatrix`)**: error responses × status code, `error_code`, `retry-after?`, what to do: rate limit (429, retry-after, wait); ramp limit (429, `ramp_limit_exceeded`, ramp up slowly); tier spend cap (429, `enforced_spend_limit_reached`, no retry-after, raise tier); your spend limit (400, raise or remove limit).

**Exercise**
1. Submit a small batch (20 requests) from your data (for example column descriptions), poll until `ended`, and write results keyed by `custom_id`. Compare its cost with the same 20 synchronous calls (from `usage`).
2. Read the `anthropic-ratelimit-*` headers from one synchronous response and note your tier's remaining tokens.

**Self-check**
1. Q: Why must batch results be keyed by `custom_id`? A: They can come back in any order.
2. Q: Do cache reads count toward ITPM? A: No. Only uncached input and cache writes count.
3. Q: You get a 429 with no `retry-after` and `enforced_spend_limit_reached`. Will retrying help? A: No. The tier's monthly spend cap was reached; access resumes next month or after a tier increase.

**Sources**: https://platform.claude.com/docs/en/build-with-claude/batch-processing · https://platform.claude.com/docs/en/api/rate-limits · https://platform.claude.com/docs/en/about-claude/pricing · https://code.claude.com/docs/en/costs

---

#### L4.7 `courses/models-tokens-cost/pricing-and-estimates` — Pricing and cost estimates

- **sidebar.order** 7 · **Time** 90 min · **Prereqs** L4.5, L4.6
- **Description**: Estimate what a Claude workload costs, including caching, batch, tools, fast mode, and data residency, and compare subscription and API billing.

**Objectives**
1. Compute the cost of a request from its `usage` fields and the price table.
2. Estimate a monthly pipeline cost with caching and batch, and a Claude Code team budget.
3. Name the pricing modifiers and which ones stack.

**Key concepts**
- **Base prices** (input / 5-minute cache write / 1-hour write / cache hit / output, per MTok): Fable 5.2 $8 / $10 / $16 / $0.20 / $40; Opus 5.5 $4 / $5 / $8 / $0.20 / $20; Sonnet 5.5 $2 / $2.50 / $4 / $0.10 / $10; Haiku 5.5 $0.10 / $0.125 / $0.20 / $0.01 / $0.50 for prompts up to 100,000 tokens ($0.50 / $0.625 / $1 / $0.05 / $2.50 above).
- **Modifiers**: Batch 50% off (stacks with caching); data residency `inference_geo: "us"` 1.1x on all token categories (Claude 4.6 and later); fast mode premium (Opus 5.5 $8 / $40, Fable 5.2 $16 / $80; not with batch); long context at standard price on 1M models except Haiku 5.5's over-100K tier.
- **Tools**: a tool-use system prompt adds tokens (286 on Opus 5.5, Sonnet 5.5, Haiku 5.5 with `auto`/`none`); web search $10 per 1,000 searches plus tokens; web fetch no extra charge; code execution free when used with the current web search or fetch tools, otherwise 1,550 free hours per organization per month then $0.05 per container-hour.
- **Managed Agents**: tokens at model rates plus $0.08 per session-hour while `running` (L5.4).
- **Tokenizer**: Claude 4.7 and later produce about 30% more tokens for the same text; recount with `count_tokens` (free, separately rate-limited).
- **Subscription vs API in Claude Code**: on Pro, Max, and Ultra, usage is included up to plan limits (`/usage` shows bars, and the dollar figure is only an estimate); usage credits bill beyond that. On the API (Console), usage is billed per token; Teams and Enterprise draw from seat allowances, with spend limits on usage credits.
- **Judge cost per completed task**, not per request: a cheaper request that needs more turns or retries isn't cheaper. (API reference guidance; see L4.8.)

**Your stack**
Monthly estimate for the nightly feedback classifier (30 nights × 50,000 rows, 6,000-token cached prefix, 200 input and 20 output tokens per row) on Haiku 5.5 vs Sonnet 5.5, synchronous vs batch, with and without caching. The page shows the arithmetic once by hand, then the calculator.

**Diagram (new `CostCalculator`, full)**
- Inputs: model (4 options), requests, uncached input tokens per request, cached prefix tokens, cache TTL (none / 5 m / 1 h), cache hit rate, output tokens per request (including thinking), batch toggle, `inference_geo: us` toggle, web searches per request.
- Outputs: cost per request, per run, per month; a stacked bar by category (input, cache write, cache read, output, tools); a "what changed the most" note when a toggle flips.
- Guided steps (the animation): start from Sonnet 5.5 synchronous, no cache → turn on caching (bar shrinks) → turn on batch (halves) → switch to Haiku 5.5 (drops again) → turn on `inference_geo: us` (rises 10%).
- Labels: all prices with "checked 2026-11-29" and a link to the pricing page.

**Exercise**
1. Take one real Claude workload you run or plan (a CI review, a nightly job) and estimate its monthly cost with the calculator.
2. Run it once and compute the actual cost from `usage` (and `total_cost_usd` if you use `claude -p` or the Agent SDK). Explain any gap.

**Self-check**
1. Q: Do the batch and caching discounts stack? A: Yes.
2. Q: What is a cache hit on Opus 5.5 worth relative to base input? A: 0.05x ($0.20 per MTok vs $4).
3. Q: What does `inference_geo: "us"` do to price? A: Applies a 1.1x multiplier to all token categories on Claude 4.6 and later models.

**Sources**: https://platform.claude.com/docs/en/about-claude/pricing · https://platform.claude.com/docs/en/build-with-claude/token-counting · https://code.claude.com/docs/en/costs

---

#### L4.8 `courses/models-tokens-cost/choosing-model-and-effort` — Capstone: choosing model and effort per task

- **sidebar.order** 8 · **Time** 120 min · **Prereqs** L4.1 to L4.7, L3.4, L1.5
- **Description**: Choose a model and effort for each job by measuring quality and cost per completed task, using this hub's agent split as the worked example.

**Objectives**
1. Explain the hub's model and effort split and the reasoning behind each choice.
2. Run an effort sweep on your own eval and pick the cheapest setting that holds quality.
3. Write a model-and-effort policy for your own agents and recurring tasks.

**Key concepts**
- **Docs guidance in one place**: Opus 5.5 is the starting point for most workloads, Fable 5.2 when evals at higher Opus effort fall short, Sonnet for most production and coding work at lower cost, Haiku for simple, high-volume tasks and simple subagents (`model: haiku`); Sonnet for agent teammates (costs page). Effort: run a sweep on your own evals rather than carrying settings over; raise effort for easy-to-miss correctness, lower it for quick iteration; `max` rarely pays off on ordinary tasks.
- **Separate gathering from judging**: reading many pages or files and extracting facts is reading, not reasoning; judging, planning, and checking claims is where a stronger model at higher effort pays off; building from a complete spec is execution.
- **Measure before cascading**: before building a multi-model cascade, try the most capable model at lower effort on the same tasks (one model also keeps one cache namespace; caches are per model). (Guidance from the Claude API reference; present as a practice, not a rule.)
- **Cost per completed task**: count retries, extra turns, and human fix-up time, not just the price per request.
- **Keep it current**: when the docs change what a model or effort level is best at, update the policy (the hub's `/learn-review` checks this guidance).

**The hub as the worked example** (quote `.claude/agents/*.md` frontmatter and CLAUDE.md "Why this split"; re-read both before building the page):

| Agent | Model, effort | Job | Why |
| --- | --- | --- | --- |
| `doc-scout` | Sonnet, medium | Reads current docs for one topic, returns facts with sources; many run in parallel; read-only | Gathering is reading; Sonnet does it well and much more cheaply, in parallel |
| `course-planner` | Opus, high | Turns research into lesson specs | Judging what is current and what to teach |
| `fact-checker` | Opus, high | Checks pages and the plan against current docs | Judging whether a claim is right |
| `page-builder` | Opus, medium | Builds one page from its spec | Execution from a detailed spec; Opus for diagram and example quality |
| main session | session default | Coordinates, verifies, small edits inline | Small edits don't need a subagent |

`xhigh` and `max` are used only for a hard one-off (for example redesigning the whole curriculum), and the session says so.

**Your stack**
Apply the same split to your infrastructure repo: a `module-auditor` subagent (Haiku, low) gathers; a reviewer (Opus, high) judges plan risk; implementation stays on the session default; CI review runs on Sonnet at medium with `--max-turns`.

**Diagram 1 (`FanOut`, pipeline variant)**
- Phases: Research (four `doc-scout` workers, badges `sonnet · medium · read-only`) → Plan (`course-planner`, `opus · high`) → Build (three `page-builder` workers, `opus · medium`) → Review (`fact-checker`, `opus · high`). The main session sits above as coordinator.
- Each worker shows a small illustrative cost bar; a toggle "all Opus high" replays with every bar taller, and a second toggle "all Sonnet medium" shows the Plan and Review phases flagged "quality risk".
- Notice: spend goes where judgment matters; gathering runs wide and cheap.

**Diagram 2 (`DecisionTree`)**: "Is the job mainly reading/extracting?" → Sonnet or Haiku at low/medium; "Does it decide what's true or what to do?" → Opus at high (Fable if evals fall short); "Is it building from a complete spec?" → Opus or Sonnet at medium; leaf note on every path: "confirm with an effort sweep".

**Exercise**
1. Pick two tasks from your L4.1 list. For each, run an effort sweep (two models × three effort levels) on 10 to 20 cases with your L3.4/L3.5 eval; record score, cost per case (from `usage`), and latency.
2. Choose the cheapest setting within your quality bar and write a one-page policy (`docs/model-policy.md` in your repo or a section in CLAUDE.md) listing each agent and recurring task with model, effort, and the evidence.
3. Set the chosen `model` and `effort` in your subagents' frontmatter.

**Self-check**
1. Q: Why does the hub run doc-scouts on Sonnet at medium rather than Opus at high? A: Gathering facts from docs is reading, not reasoning; Sonnet does it well and much more cheaply, and scouts run in parallel. Opus at high is kept for judging and planning.
2. Q: Before building a Haiku → Sonnet → Opus cascade, what should you measure first? A: The most capable model at lower effort on the same tasks; it may match the cascade with one model and one cache.
3. Q: What is the right unit for comparing two settings? A: Cost per completed task at your quality bar (including retries and extra turns), not price per request.

**Sources**: https://platform.claude.com/docs/en/about-claude/models/overview · https://platform.claude.com/docs/en/build-with-claude/effort · https://code.claude.com/docs/en/costs · https://code.claude.com/docs/en/best-practices · https://code.claude.com/docs/en/sub-agents · Claude API reference bundled with Claude Code's `claude-api` skill (cost-optimization guidance; no public URL) **[VERIFY: find a public doc page for the "lower effort before cascade" guidance, or keep it labelled as practice]**

---

### Track 5: The wider platform (`claude-platform`)

Lessons L5.1 to L5.6 cover the API, Managed Agents, and the apps. L5.7 to L5.10 are the data-pipeline lessons (the former Elective E.1 to E.4, updated and renumbered).

#### L5.1 `courses/claude-platform/api-fundamentals` — Claude API fundamentals

- **sidebar.order** 1 · **Time** 90 min · **Prereqs** L4.1
- **Description**: Make Messages API calls with the official SDK, and read the request and response anatomy well enough to debug any integration.

**Objectives**
1. Send a Messages API request with the Python SDK and with raw HTTP, with the right headers.
2. Read a response: content blocks, `stop_reason`, and `usage`.
3. Build a multi-turn conversation correctly (the API is stateless).
4. Name the other API surfaces and the official SDKs.

**Key concepts**
- **Base**: `https://api.anthropic.com`; `POST /v1/messages`. Headers: `Authorization: Bearer <key or WIF token>` (or the legacy `x-api-key`), `anthropic-version` (for example `2026-10-21`), `content-type: application/json`; `anthropic-workspace-id` when a key isn't scoped to a workspace. SDKs send these for you.
- **Other APIs**: Message Batches (`/v1/messages/batches`), Token Counting (`/v1/messages/count_tokens`), Models (`/v1/models`), Files (`/v1/files`), Skills (`/v1/skills`); in beta, Agents, Sessions, and Environments for Managed Agents (L5.4).
- **SDKs**: Python, TypeScript, C#, Go, Java, PHP, Ruby, plus the `ant` CLI. Python: `pip install anthropic`; `anthropic.Anthropic()` reads credentials from the environment; the SDK retries connection errors, 408, 409, 429, and 5xx (2 retries by default).
- **Request shape**: `model`, `max_tokens`, `messages` (alternating roles; the first is `user`), optional `system`, `tools`, `output_config` (effort, format), `thinking`. Content blocks: `text`, `image`, `document` (PDFs), `tool_use`/`tool_result`. Mid-conversation operator instructions can be appended as `{"role": "system"}` messages on current models. Assistant prefill returns a 400 on current models (use structured outputs, L3.3).
- **Stateless**: send the full history every turn (or use caching to make that cheap, L4.5).
- **Response**: a list of content blocks (check `type` before reading `.text`), `stop_reason` (`end_turn`, `max_tokens`, `stop_sequence`, `tool_use`, `pause_turn`, `refusal`; `stop_details` explains refusals), and `usage` (input, output, cache fields).
- **Limits and IDs**: request size 128 MB for Messages (32 MB on some cloud platforms); every response has a `request-id` header to quote to support; workspaces separate keys, spend, and files.
- **The Console** (platform.claude.com): API keys, workspaces, the playground for trying prompts, usage and cost pages, rate limits.

**Your stack**
A small Python module `claude_client.py` in your repo that wraps one call: sends a Snowflake query plan (text) and asks for an explanation; logs `request-id`, `usage`, and `stop_reason` to your standard logger.

**Diagram (`SequenceFlow`)**
- Lanes: Your code · SDK · `api.anthropic.com` · Model.
- Request card expands to show headers and body; response card shows content blocks, `stop_reason`, and `usage`, with the `request-id` header highlighted.
- Second pass: a two-turn conversation where your code appends the assistant message and the next user message before resending; a note "the API remembers nothing between requests".
- Third pass: `stop_reason: max_tokens` → your code raises `max_tokens` or streams (L5.3).
- Notice: every turn is a full new request; `stop_reason` decides your next step.

**Exercise**
1. Send one request with `curl` (headers by hand) and the same with the Python SDK; compare.
2. Build a three-turn conversation and log `usage` per turn; notice input grows each turn.
3. Trigger `stop_reason: "max_tokens"` with a tiny `max_tokens` and handle it.

**Self-check**
1. Q: Which header carries the API version? A: `anthropic-version`.
2. Q: Why does input token count grow every turn of a conversation? A: The API is stateless; each request resends the full history.
3. Q: How do you force a JSON shape now that prefill returns a 400? A: Structured outputs (`output_config.format`) or strict tool use.

**Sources**: https://platform.claude.com/docs/en/api/overview · https://platform.claude.com/docs/en/about-claude/models/overview · https://platform.claude.com/docs/en/build-with-claude/structured-outputs · https://platform.claude.com/docs/en/build-with-claude/working-with-messages **[VERIFY: linked, not read]**

---

#### L5.2 `courses/claude-platform/tool-use-api` — Tool use in the API

- **sidebar.order** 2 · **Time** 120 min · **Prereqs** L5.1, L2.1
- **Description**: Write the tool-use loop yourself, use server tools, and know when to reach for the tool runner, the MCP connector, or the Agent SDK instead.

**Objectives**
1. Implement a client-tool round trip (`tool_use` → your code → `tool_result`).
2. Distinguish client tools, Anthropic-schema client tools, and server tools.
3. Handle parallel tool calls and tool errors correctly.
4. Choose between a manual loop, the tool runner, the MCP connector, and the Agent SDK.

**Key concepts**
- **Where code runs**: client tools (yours, plus Anthropic-schema tools like `bash`, `text_editor`, memory, computer use, browser use) run in your application: Claude returns `stop_reason: "tool_use"` with `tool_use` blocks; you run them and send `tool_result` blocks. Server tools (web search, web fetch, code execution, tool search, advisor, MCP connector) run on Anthropic's infrastructure and return results in the same response.
- **Defining tools**: `name`, `description` (Claude decides from it), `input_schema` (JSON Schema); `strict: true` guarantees calls match the schema (L3.3).
- **`tool_choice`**: `auto` (default), `none`. Forcing a tool (`any`, `tool`) returns a 400 on Opus 5.5, Sonnet 5.5, and Fable 5.2; steer from the prompt ("use the tools to investigate before responding") or use strict tools or structured outputs. `disable_parallel_tool_use: true` limits to one call per turn.
- **Parallel calls**: one response can contain several `tool_use` blocks; return all `tool_result` blocks in one user message. Report failures with `is_error: true` rather than dropping them.
- **Pricing**: tool definitions and blocks are input tokens, plus a tool-use system prompt (286 tokens on the 5.5 models); web search adds $10 per 1,000 searches (L4.7).
- **Helpers**: the SDK **tool runner** (beta) runs the loop over tools you define; the **MCP connector** lets the Messages API call remote MCP servers without your own MCP client **[VERIFY beta header and fields at build time]**; the **Agent SDK** (L2.5) gives the full Claude Code harness with built-in tools. They are different products: the tool runner is not the Agent SDK.

**Your stack**
A `warehouse_tools.py` with two client tools over DuckDB (`describe_table`, `run_readonly_query`, same guards as L2.3) driven by a manual loop; then the same question answered with the web search server tool for "what's new in dbt 1.x" to contrast where code runs.

**Diagram 1 (`SequenceFlow`)**
- Lanes: Your code · API/Claude · Your tools (DuckDB) · Anthropic server tools.
- Pass 1 (client tool): request with `tools` → response `stop_reason: tool_use` with two parallel `tool_use` blocks → your code runs both → one user message with two `tool_result` blocks (one `is_error: true` "table not found") → Claude retries with the right table → `end_turn`.
- Pass 2 (server tool): request with `web_search` → Anthropic lane runs the search → results return inside the same response.
- Notice: client tools need your loop; server tools don't; all parallel results go back together.

**Diagram 2 (`DecisionTree`)**: "Do you need Claude Code's built-in tools (files, shell)?" → Agent SDK; "Only your own tools, and you want the loop handled?" → tool runner; "Full control of each turn?" → manual loop; "Remote MCP server, no MCP client?" → MCP connector; "Anthropic hosts the loop and sandbox?" → Managed Agents (L5.4).

**Exercise**: implement the manual loop with two DuckDB tools, ask a question that needs both, make one tool fail and return `is_error`, and log the turns and `usage`.

**Self-check**
1. Q: Claude returns two `tool_use` blocks. How do you send results? A: Both `tool_result` blocks in a single user message.
2. Q: Can you force a specific tool on Opus 5.5 with `tool_choice: {"type": "tool"}`? A: No, it returns a 400; use `auto` with prompt steering, strict tools, or structured outputs.
3. Q: Who runs a web search tool call? A: Anthropic (it's a server tool); the result arrives in the same response.

**Sources**: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview · https://platform.claude.com/docs/en/about-claude/pricing · https://code.claude.com/docs/en/agent-sdk/overview · https://platform.claude.com/docs/en/agents-and-tools/mcp-connector **[VERIFY: linked, not read]**

---

#### L5.3 `courses/claude-platform/files-streaming-documents` — Files, documents, and streaming

- **sidebar.order** 3 · **Time** 90 min · **Prereqs** L5.1
- **Description**: Upload documents once and reuse them, send PDFs and images safely, and stream long responses.

**Objectives**
1. Upload a file with the Files API and reference it by `file_id`.
2. Explain the Files API's workspace scope and why user-supplied file IDs are dangerous.
3. Stream a response and name the server-sent event types in order.

**Key concepts**
- **Files API** (stable, no beta header): upload once to `POST /v1/files`, get a `file_id`, then reference it in a `document` block (PDF, plain text), an `image` block, or a `container_upload` block (datasets for the code execution tool). Up to 500 MB per file and 1 TB per organization. Files are scoped to the **workspace**: any key with access to the workspace can use any file, so never accept `file_id`s from end users, and use a workspace per tenant for isolation. Only files created by skills or code execution are downloadable. Optional `expires_in_seconds` (1 hour to 90 days). Upload, list, and delete are free; file content used in a request is billed as input tokens. About 500 requests per minute. Available on the Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed), and Foundry (hosted on Anthropic); not ZDR-eligible.
- **Documents and images**: up to 600 images or PDF pages per request; `.docx`/`.xlsx` need converting (to PDF or text) first; citations can be turned on per document block (they can't be combined with `output_config.format`).
- **Streaming**: set `"stream": true` (or the SDK's `.stream()`); events arrive as `message_start` → for each block `content_block_start`, one or more `content_block_delta` (`text_delta`, `input_json_delta` for tool inputs, `thinking_delta`), `content_block_stop` → `message_delta` (stop reason; `usage` is cumulative) → `message_stop`, with `ping` events anywhere. `stream.get_final_message()` collects everything into a normal `Message`; the SDKs require streaming for large `max_tokens` to avoid HTTP timeouts.

**Your stack**
Upload ten data-contract PDFs once, then ask several questions per contract over a week without re-uploading (reference by `file_id`); stream a long migration-plan answer into your terminal while it generates.

**Diagram 1 (`PipelineFlow`)**: local PDFs → `POST /v1/files` → `file_id`s stored in your app (a lock icon: "server-side only, never from users") → several Messages requests each with a `document` block referencing a `file_id` → answers. A side gate "workspace boundary" shows another tenant's request blocked by a separate workspace.

**Diagram 2 (`SequenceFlow`, stream variant)**: the event sequence as cards arriving left to right: `message_start`, `content_block_start (thinking)`, `thinking_delta`×n, `content_block_stop`, `content_block_start (text)`, `text_delta`×n, `content_block_stop`, `message_delta (stop_reason, usage)`, `message_stop`, with a `ping` dropped in mid-stream.

**Exercise**: upload two PDFs, ask a question that needs both by `file_id`, then stream a long answer and print text deltas as they arrive; finally get the full message with `get_final_message()` and log `usage`.

**Self-check**
1. Q: Why must your app never accept a `file_id` from a user? A: Files are workspace-scoped, so a user-supplied ID could read another user's upload.
2. Q: Can you download a PDF you uploaded? A: No. Only files created by skills or the code execution tool are downloadable.
3. Q: In a stream, which event carries the stop reason? A: `message_delta` (followed by `message_stop`).

**Sources**: https://platform.claude.com/docs/en/build-with-claude/files · https://platform.claude.com/docs/en/build-with-claude/streaming · https://platform.claude.com/docs/en/build-with-claude/context-windows · https://platform.claude.com/docs/en/api/overview

---

#### L5.4 `courses/claude-platform/managed-agents` — Claude Managed Agents

- **sidebar.order** 4 · **Time** 120 min · **Prereqs** L5.2, L2.5
- **Description**: Run an agent on Anthropic's managed harness and sandbox, and decide when that beats the Agent SDK or your own loop.

**Objectives**
1. Name the four core concepts (agent, environment, session, events) and the flow between them.
2. Explain what Managed Agents hosts for you, what it costs, and its data-handling limits.
3. Choose between Managed Agents, the Agent SDK, and a Messages API loop for a data job.

**Key concepts**
- **What it is** (beta; header `managed-agents-2026-04-01`, set automatically by the SDK): a pre-built, configurable agent harness running in managed infrastructure, for long-running and asynchronous work. Claude can read files, run commands, browse the web, and run code in a secure sandbox; the harness handles prompt caching and compaction.
- **Concepts**: **Agent** (model, system prompt, tools, MCP servers, skills; created once and referenced by ID; versioned), **Environment** (where sessions run: an Anthropic-managed cloud sandbox or a self-hosted sandbox), **Session** (a running agent instance for one task), **Events** (user turns, tool results, status updates, streamed as server-sent events; history kept server-side). You can steer or interrupt a running session with more events.
- **Tools**: bash, file operations (read, write, edit, glob, grep), web search and fetch (with allow/block lists), MCP servers. Files mount read-only under `/mnt/session/uploads`; outputs written to `/mnt/session/outputs/` are downloadable through the Files API. Effort is set on the agent's model object.
- **Scheduling**: scheduled deployments run sessions on a cron schedule.
- **Cost and limits**: tokens at model rates plus $0.08 per session-hour, metered only while the session is `running` (not idle); no batch discount. Create endpoints 300 requests per minute, read endpoints 1,200.
- **Data handling**: stateful by design (transcripts persist until you delete them), so not ZDR- or HIPAA-eligible, except self-hosted Managed Agents for ZDR. Available on the Claude API, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed).
- **When to use**: long-running tasks with many tool calls, no wish to build a loop or sandbox, stateful sessions, scheduled runs. Use the Messages API for custom loops and fine-grained control; use the Agent SDK (L2.5) to run Claude Code's harness in your own process.

**Your stack**
A weekly "warehouse hygiene" agent: reads a mounted export of `INFORMATION_SCHEMA` (no live credentials in the sandbox), finds tables with no owner tag or no recent reads, and writes a markdown report to `/mnt/session/outputs/`; a scheduled deployment runs it Monday mornings. Compare with L2.8's self-hosted CI agent.

**Diagram 1 (`SequenceFlow`)**
- Lanes: Your app · Agents API · Environment (sandbox) · Session event stream.
- Steps: create agent (once; ID stored) → create environment → create session (agent ID + environment) → send `user.message` event → stream of events (tool use in sandbox: bash, file reads, web fetch) → steering event mid-run → final output written to `/mnt/session/outputs/` → download via Files API. A meter labelled "session-hours (running only)" ticks while tools run and pauses while idle.
- Notice: you define once and run many times; the loop and the sandbox are Anthropic's.

**Diagram 2 (`ComparisonMatrix`)**: Messages API loop vs tool runner vs Agent SDK vs Managed Agents across "who runs the loop", "who hosts tool execution", "built-in tools", "state", "scheduling", "ZDR", "extra cost".

**Exercise** (cost-aware: one short session)
1. With the SDK, create an agent and environment, start a session that summarizes a small public CSV you upload, and download the output file.
2. Record tokens and session runtime; delete the session afterwards.
3. Write a half-page note: would your L2.8 triage agent be better on Managed Agents? Why or why not?

**Self-check**
1. Q: What do you create once, and what per run? A: The agent (and environment) once, referenced by ID; a session per run.
2. Q: Is session time billed while the agent waits for your next message? A: No. Runtime accrues only while the session is `running`.
3. Q: Your organization requires Zero Data Retention. Can you use Anthropic-hosted Managed Agents? A: No; it isn't ZDR-eligible (self-hosted Managed Agents is the exception).

**Sources**: https://platform.claude.com/docs/en/managed-agents/overview · https://platform.claude.com/docs/en/about-claude/pricing · https://platform.claude.com/docs/en/api/rate-limits · https://platform.claude.com/docs/en/build-with-claude/files · https://platform.claude.com/docs/en/managed-agents/quickstart **[VERIFY: quickstart linked, not read; check SDK method names before writing code]**

---

#### L5.5 `courses/claude-platform/claude-apps` — The Claude apps: web, desktop, mobile, and projects

- **sidebar.order** 5 · **Time** 75 min · **Prereqs** none beyond Track 0
- **Description**: Know what each Claude app surface is for, how chat and Cowork fit together, and how projects carry knowledge and instructions.

**Objectives**
1. Choose the right surface (web, desktop, mobile, Claude Code surfaces) for a task.
2. Set up a project with knowledge and instructions for your data work.
3. Explain how app usage relates to your plan's limits and Claude Code usage.

**Key concepts**
- **Surfaces**: claude.ai on the web, Claude Desktop, and the Claude mobile app (iOS, Android). **Chat and Cowork** are merging into one experience: you describe what you need and Claude either answers or carries out a multi-step task (rolling out to Pro, Max, Ultra, and to Team and Enterprise where enabled). Claude can search the web, read files, run code, and return documents, spreadsheets, and presentations; longer tasks keep running in the cloud after you close the laptop; local files, the built-in browser, and computer use need Claude Desktop open; recurring tasks can be scheduled.
- **Claude Code surfaces** (platforms page): CLI (full feature set, scripting, Agent SDK), Desktop (diff viewer, parallel sessions, computer use on Pro, Max, Ultra), VS Code and JetBrains, web at claude.ai/code (cloud sessions that continue offline), and mobile (start and monitor cloud sessions; Remote Control for local sessions). Configuration, project memory, and MCP servers are shared across local surfaces.
- **Projects**: self-contained workspaces with their own chats, a knowledge base (files used as background in every chat of the project), and project instructions. On paid plans, when knowledge nears the context limit Claude switches to retrieval (RAG), expanding capacity by up to 10x. Free accounts have up to five projects. Team and Enterprise can share projects ("Can view", "Can edit"). A new version (beta, rolling out starting with Claude Code) treats a project as one conversation that runs parallel cloud threads, each starting with the project's files, instructions, and memory.
- **Usage**: app usage counts against your plan; on Team and Enterprise the seat allowance is shared across chat, Cowork, and Claude Code (L4.4); longer agentic tasks use more.

**Your stack**
A "Warehouse conventions" project: knowledge = your dbt style guide, naming conventions, a schema export of the marts layer, and the on-call runbook; instructions = "answer as a senior data engineer on this team; cite the convention you apply". Use it from mobile to answer a quick "what's the grain of `fct_orders`?" while away from your laptop.

**Diagram (`LayerStack`, map variant)**
- Bottom: "Your plan's usage (shared)". Middle: three surface tiles (Web, Desktop, Mobile) with badges for what each adds (Desktop: local files, browser, computer use; Mobile: on the go, monitor tasks). Top: feature tiles that work across surfaces (projects, artifacts, connectors, skills) and a separate group for Claude Code surfaces.
- Animation: a task card ("summarize this week's failed DAG runs into a doc") travels from Mobile (start) to the cloud (runs on) to Desktop (open the result), lighting the tiles it uses.
- Notice: features follow you across surfaces; local access needs Desktop.

**Exercise**: create the project above (no secrets or credentials in its knowledge), ask three questions that need its knowledge, and compare one answer with the same question outside the project.

**Self-check**
1. Q: Which surface do you need for Claude to work with files on your machine? A: Claude Desktop (open).
2. Q: What happens when a project's knowledge nears the context limit on a paid plan? A: Claude switches to retrieval (RAG), expanding capacity by up to 10x.
3. Q: On a Team plan, does chat usage affect your Claude Code allowance? A: Yes; the seat allowance is shared across chat, Cowork, and Claude Code.

**Sources**: https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude · https://support.claude.com/en/articles/9517075-what-are-projects · https://code.claude.com/docs/en/platforms · https://code.claude.com/docs/en/costs · https://code.claude.com/docs/en/claude-projects **[VERIFY: new-projects page linked, not read]**

---

#### L5.6 `courses/claude-platform/artifacts-connectors-chrome` — Artifacts, connectors, and Claude in Chrome

- **sidebar.order** 6 · **Time** 90 min · **Prereqs** L5.5; L2.2 helpful
- **Description**: Make and share artifacts, connect Claude to your tools with connectors, and use Claude in Chrome safely.

**Objectives**
1. Create an artifact from a template and from Claude Code, and share it deliberately.
2. Add a directory connector and explain how custom connectors relate to MCP.
3. Describe Claude in Chrome's permissions and safety model and pick a safe first use.

**Key concepts**
- **Artifacts (apps)**: self-contained content Claude makes (documents, designs, decks, dashboards, diagrams, small tools) that opens beside the conversation, can be edited, and is saved to the Artifacts tab; they start private. Templates: Docs, Slides, Design on all plans; Data on Pro and above; Sheets and Whiteboards in beta (Pro and above). Exports: Docs to Word, PDF, Markdown, Google Docs; Slides to PowerPoint, PDF, Google Slides. On Pro and above, artifacts can use connected apps (each viewer connects their own, except with live sharing) and can call Claude, counting against the viewer's plan. Artifacts made in chat before 2026-09-16 are "legacy" (still viewable and publishable, no new ones).
- **Artifacts from Claude Code**: Claude Code publishes a live page to a private claude.ai URL (Pro, Max, Ultra, Team, Enterprise; signed in with `/login`; not with API keys or cloud providers); `/artifacts` lists them; sharing is within the organization or public (public off by default on Team and Enterprise); pages can pull live data through claude.ai connectors using the viewer's account. (This hub's PathwayMap and lesson diagrams are built as site components, not artifacts.)
- **Connectors**: MCP-based connections to your apps and services, used across Claude, Claude Desktop, Claude Code, and the API. Browse the directory (Customize > Connectors), connect and authenticate, then toggle per conversation; "Tool access" can load tools on demand when you have many. **Custom connectors** point at a remote MCP server URL; Claude reaches them from Anthropic's cloud, so the server must be publicly reachable (your L2.3 stdio server is not one). Desktop extensions run locally in Claude Desktop. Claude inherits your permissions in the connected service; you can require approval before each tool use; Team and Enterprise Owners enable connectors and set per-tool limits (always allow, needs approval, blocked).
- **Claude in Chrome**: a Chrome extension (paid plans; Google Chrome only, not other Chromium browsers or mobile) that lets Claude read, click, and navigate sites in a side panel, from Cowork, or from Claude Code. It requests permissions such as scripting, debugger, tabs, and downloads; starts in an "automatically approve" mode that pauses for approval when needed; can intervene on sites it detects as high-risk; admins can allowlist or blocklist sites. Anthropic describes it as protected by safety classifiers "but still risky". Features include shortcuts, scheduled tasks, and multi-tab work. In Claude Desktop it is a connector that is off by default per conversation.

**Your stack**
- Artifact: a data-quality dashboard of last night's test failures, built from Claude Code with data your session already pulled, shared with your team (not public).
- Connector: a directory connector for your issue tracker so Claude can file a ticket for a failing dbt test; a custom connector only for a remote MCP server you host publicly with proper auth (never expose a warehouse server without OAuth and a read-only role).
- Claude in Chrome: read-only checks of a vendor status page or a SaaS admin page that has no API. Avoid pointing it at production consoles (AWS, Snowflake admin) where a mis-click has real consequences.

**Diagram (`LayerStack`, map variant)**
- Center: "Claude (any surface)". Around it three tiles that light in turn: **Artifacts** (a page with "private → shared → public" toggle and "connector calls use the viewer's account"), **Connectors** (directory connector, custom remote MCP connector with a "must be publicly reachable" note, desktop extension running locally), **Claude in Chrome** (side panel with a permission shield and a "high-risk site" stop sign).
- Animation: one task ("check last night's failures, file tickets, share a dashboard") flows through connector → artifact → shared link, with the Chrome tile staying dim as "not needed when there is an API".
- Notice: connectors are MCP under the hood; prefer an API or connector over browser automation.

**Exercise**
1. Make one artifact in claude.ai from the Docs or Data template (for example your L4.8 model policy) and one from Claude Code; share one within your organization only (or keep both private on a personal plan).
2. Add one directory connector, enable it for one conversation, and require approval before tool use.
3. If you use Chrome, install Claude in Chrome and run one read-only task; note each permission prompt.

**Self-check**
1. Q: Can a claude.ai custom connector point at your local stdio MCP server? A: No. Custom connectors are reached from Anthropic's cloud and must be publicly reachable remote MCP servers; local servers run as desktop extensions or in Claude Code.
2. Q: A teammate opens your connector-backed artifact. Whose account do the connector calls use? A: The viewer's own account (unless you turned on live sharing).
3. Q: Which browsers does Claude in Chrome support? A: Google Chrome only (not other Chromium browsers or mobile).

**Sources**: https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them · https://code.claude.com/docs/en/artifacts · https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities · https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome · https://code.claude.com/docs/en/chrome **[VERIFY: Claude Code Chrome page linked, not read]**

---

#### L5.7 `courses/claude-platform/messages-api-for-pipelines` — The Messages API in a pipeline task

(Former E.1.)

- **sidebar.order** 7 · **Time** 90 min · **Prereqs** L5.1, L4.2
- **Description**: Call Claude from an Airflow or Spark task with the right model, effort, streaming, retries, and stop-reason handling.
- **Objectives**: (1) make a Messages API call from an Airflow task with the Python `anthropic` SDK; (2) choose model and `output_config.effort` per task; (3) handle `stop_reason` (including `refusal` and `max_tokens`) and retries; (4) log `request-id` and `usage` for cost tracking.
- **Key concepts**: model choice from L4.1 (Haiku 5.5 for high-volume summarization and classification, Sonnet 5.5 when judgment matters); effort from L4.2 (Haiku 5.5 defaults to `medium`; use `low` for simple, high-volume requests); thinking is billed as output and counts toward `max_tokens`, so leave room; stream long outputs (SDKs require it for large `max_tokens`); the SDK retries connection errors, 408, 409, 429, and 5xx (default 2) and you should make the task idempotent; check `stop_reason` before reading content (`refusal` comes with `stop_details`); prefill returns a 400 on current models; log `request-id` for support and `usage` for cost.
- **Your stack**: an Airflow task (`PythonOperator` or `@task`) that summarizes a failed Spark job's driver log tail into a ticket body with Haiku 5.5 at `low` effort, writes the ticket, and records tokens per run in a metrics table.
- **Diagram (`SequenceFlow`)**: Airflow task → SDK → API → response with `stop_reason` branches: `end_turn` → write ticket; `max_tokens` → retry with streaming and a larger limit; `refusal` → route to a human queue; 429 → SDK retry with backoff (respecting `retry-after`).
- **Exercise**: implement the task locally against five real log tails; record `usage` and cost per call (L4.7); run once with a tiny `max_tokens` to exercise that branch.
- **Self-check**: (1) Q: Which parameter controls reasoning depth and spend on Haiku 5.5? A: `output_config.effort`. (2) Q: What happens with an assistant prefill on current models? A: A 400 error. (3) Q: Which errors does the SDK retry by default? A: Connection errors, 408, 409, 429, and 5xx, with 2 retries.
- **Sources**: https://platform.claude.com/docs/en/about-claude/models/overview · https://platform.claude.com/docs/en/build-with-claude/effort · https://platform.claude.com/docs/en/build-with-claude/thinking · https://platform.claude.com/docs/en/build-with-claude/streaming · https://platform.claude.com/docs/en/api/rate-limits

#### L5.8 `courses/claude-platform/batch-extraction` — Batch extraction into the warehouse

(Former E.2.)

- **sidebar.order** 8 · **Time** 90 min · **Prereqs** L5.7, L3.3, L4.6
- **Description**: Extract structured fields from thousands of documents at half price with the Message Batches API and structured outputs, and load them idempotently.
- **Objectives**: (1) build batch requests with `custom_id`s and structured outputs; (2) poll and stream results; (3) load results idempotently with a `MERGE` keyed by `custom_id`; (4) handle `errored` and `expired` results.
- **Key concepts**: batch lifecycle and limits from L4.6 (50% off; up to 100,000 requests or 256 MB per batch; most finish within an hour; expire after 24 hours unprocessed; results for 29 days; any order); `output_config.format` JSON schema per request (L3.3), with Pydantic validation after; estimate cost first with `count_tokens` (free) and the L4.7 calculator; use a shared cached prefix with the 1-hour TTL; batches aren't ramp-limited but have their own queue limits.
- **Your stack**: extract contract fields (vendor, renewal date, SLA hours, data categories) from 20,000 vendor PDFs or support tickets in S3 into a Snowflake staging table; an Airflow DAG submits the batch, polls `processing_status` with a sensor, streams results, validates, and `MERGE`s on `custom_id`.
- **Diagram (`PipelineFlow`)**: S3 docs → batch requests (one `custom_id` per doc) → batch job (`in_progress` → `ended`) → results stream → Pydantic validation gate → `MERGE` into Snowflake; a side branch for `errored`/`expired` → resubmit queue.
- **Exercise**: run a 50-document batch; reconcile counts by result type; re-run the load and confirm no duplicates.
- **Self-check**: (1) Q: Why key results by `custom_id`? A: They come back in any order. (2) Q: Batch discount? A: 50% on input and output. (3) Q: A batch request is still unprocessed after 24 hours. What happens? A: It expires; resubmit it in a new batch.
- **Sources**: https://platform.claude.com/docs/en/build-with-claude/batch-processing · https://platform.claude.com/docs/en/build-with-claude/structured-outputs · https://platform.claude.com/docs/en/about-claude/pricing · https://platform.claude.com/docs/en/build-with-claude/token-counting

#### L5.9 `courses/claude-platform/cached-classification-at-scale` — Cached classification at scale

(Former E.3, reworked: the caching concepts now live in L4.5; this lesson applies them in a pipeline.)

- **sidebar.order** 9 · **Time** 75 min · **Prereqs** L5.7, L4.5, L4.6
- **Description**: Classify tens of thousands of rows against a long taxonomy with a cached prefix, and prove the cache is working from the numbers.
- **Objectives**: (1) structure requests so the taxonomy is a stable cached prefix; (2) verify the hit rate from `usage` and fix a silent invalidator; (3) use cache-aware ITPM to size concurrency; (4) choose synchronous-with-cache vs batch for the job.
- **Key concepts** (applied from L4.5 and L4.6): put stable content first (tools, then a frozen system prompt with the taxonomy) and per-row content after the breakpoint; minimum cacheable prefix 512 tokens on current models; 5-minute TTL refreshed on each hit (the 1-hour TTL is for gaps longer than five minutes, such as batches); hit check with `cache_read_input_tokens`; cache reads don't count toward ITPM, so a high hit rate raises effective throughput; caches are per model and per workspace; `{{ ds }}` or timestamps in the system prompt break every request.
- **Your stack**: classify 50,000 rows of free-text product feedback (or support tickets) into a 120-label taxonomy with Haiku 5.5 from a Spark or Airflow job; write labels back to Snowflake.
- **Diagram (`ContextMeter` reused)**: the cached prefix block turns green on hits as requests stream past; a "run date in system prompt" chip turns every block amber (miss); moving it into the user message restores green. A small counter shows ITPM used vs total input processed.
- **Exercise**: measure hit rate on 100 calls before and after fixing an invalidator; compute the cost difference with the L4.7 calculator; decide whether this job should be a batch instead.
- **Self-check**: (1) Q: Where do per-run values like the run date go? A: After the last cache breakpoint (in the user message), not in the system prompt. (2) Q: How do you confirm hits? A: `cache_read_input_tokens > 0` on repeated requests. (3) Q: Why can a cached job run faster under the same rate limits? A: Cache reads don't count toward ITPM.
- **Sources**: https://platform.claude.com/docs/en/build-with-claude/prompt-caching · https://platform.claude.com/docs/en/api/rate-limits · https://platform.claude.com/docs/en/about-claude/pricing

#### L5.10 `courses/claude-platform/choosing-a-surface` — Capstone: single call, workflow, or agent?

(Former E.4, extended with Managed Agents.)

- **sidebar.order** 10 · **Time** 90 min · **Prereqs** L5.1 to L5.9, L2.5
- **Description**: Choose between a single call, a code-orchestrated workflow, the tool runner, the Agent SDK, and Managed Agents for a data job, and defend the choice with cost and risk.
- **Objectives**: (1) apply four criteria (complexity, value, viability, cost of error) to decide whether a job needs an agent; (2) map a job to a surface; (3) write a design note with a cost estimate (L4.7) and a quality check (L3.4).
- **Key concepts**: start simple: single calls and code-orchestrated workflows handle most pipeline cases; reach for an agent only when the task is open-ended and multi-step, worth the cost and latency, within Claude's ability, and its errors can be caught and recovered. Surfaces: Messages API single call; workflow (your code orchestrates calls); manual tool loop or SDK tool runner (your own tools, you host); Agent SDK (Claude Code's harness with built-in tools, you host); Managed Agents (Anthropic hosts the harness and sandbox; beta; session-hour billing; not ZDR). The tool runner is not the Agent SDK. (The four criteria come from the Claude API reference guidance; label them as practice.)
- **Your stack**: three jobs walk through the decision: "classify rows" → single call (plus batch and cache); "extract, validate, load" → workflow; "investigate why a nightly pipeline is failing across repos and logs" → agent (Agent SDK in CI, L2.8, or Managed Agents, L5.4).
- **Diagram (`DecisionTree`)**: the four criteria as gates leading to five surface leaves, with the three jobs animating down the tree; each leaf shows a cost note from L4.7.
- **Exercise**: write a one-page design note for one real pipeline job: chosen surface, model and effort (L4.8), estimated monthly cost (L4.7), and the eval that will tell you it works (L3.4).
- **Self-check**: (1) Q: When is an agent the wrong choice? A: When any of complexity, value, viability, or recoverability of errors says no. (2) Q: Tool runner vs Agent SDK? A: The tool runner loops over your own tools via the Messages API; the Agent SDK is Claude Code's full harness with built-in tools. (3) Q: What does Managed Agents add over the Agent SDK? A: Anthropic hosts the loop and the per-session sandbox (and scheduling), billed per session-hour on top of tokens.
- **Sources**: https://code.claude.com/docs/en/agent-sdk/overview · https://platform.claude.com/docs/en/managed-agents/overview · https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview · https://platform.claude.com/docs/en/about-claude/pricing

---

## 4. Learning by building: the hub as a live example

| Hub artifact (path) | What it demonstrates | Lessons that use it |
| --- | --- | --- |
| `.claude/agents/doc-scout.md` (`model: sonnet`, `effort: medium`, read-only tools; "never writes files") | A cheap, parallel, read-only gatherer; tool scoping as enforcement | L0.4, L1.5, L4.8 |
| `.claude/agents/course-planner.md` (`model: opus`, `effort: high`, tools incl. WebSearch, Write) | Subagent definition; effort per subagent; this plan is its output | L0.4, L1.5, L4.8 |
| `.claude/agents/fact-checker.md` (`model: opus`, `effort: high`, read-only) | An independent reviewer that judges against sources; used by `/learn-review` | L1.5, L4.8 |
| `.claude/agents/page-builder.md` (`model: opus`, `effort: medium`, tools incl. Bash) | Effort trade-off; parallel builders that never share files; "subagent output is evidence" | L0.4, L1.5, L1.7, L4.8 |
| `CLAUDE.md` "Agents, models, and effort" table and "Why this split" | Choosing model and effort per job (gather vs judge vs build) | L0.4, L4.8 |
| `CLAUDE.md` starting with `@AGENTS.md` (was a plain link in v1) | Scopes and loading; link vs `@import`, as a before/after | L1.1, L0.5 |
| `CLAUDE.md` rule "Push only when the user runs `/learn-publish` or explicitly says to push" | Request vs enforcement (a rule or hook would enforce) | L0.3, L1.4 |
| `.claude/skills/learn-add`, `learn-build`, `learn-review`, `learn-publish` (`disable-model-invocation: true`, `argument-hint`) | User-only skills for actions that spend tokens or publish; skills that orchestrate subagents | L1.3, L1.5 |
| `.claude/skills/journal/SKILL.md` and `learn-next` (model-invocable) | Skill anatomy; skills Claude may run on its own; possible `` !`git status` `` injection; eval target | L1.3, L3.6 |
| `/learn-review` and `docs/reviews/` | Keeping content current against official docs; a recurring check | L1.8 (scheduling idea), L4.8 |
| `.github/workflows/deploy.yml` | Least-privilege `permissions`, `concurrency`; contrast with a Claude workflow | L1.9 |
| `astro.config.mjs` explicit course groups | A small decision recorded in the decisions log | (journal only) |
| `src/components/diagrams/LoopDiagram.astro` | The agentic loop diagram (three phases) used across lessons | L0.1 |
| Build journal (`src/content/docs/journal/`) | Documenting decisions; each lesson's journal entry links back | all (via the journal skill) |

Builder rule: before quoting any hub file on a page, re-read it (it may have changed since this plan) and quote it exactly.

---

## 5. Build order and reusable diagram components

### 5.1 Milestones

| Milestone | Lessons | New components needed | Notes |
| --- | --- | --- | --- |
| **M1 (build first)** | L0.1, L0.2, L0.3, L0.4, L0.5, L1.1, L1.2, L1.3 (8 lessons) + `foundations/index`, `claude-code-workflows/index` | `SequenceFlow`, `ContextMeter`, `DialSelector`, `LayerStack`, `ComparisonMatrix`, `FileTree` | Build the six components first (one agent, sequentially, since they share `custom.css`), then lessons in parallel (one page-builder per lesson). |
| M1.5 | `PathwayMap` on `pathway.mdx` (and optionally the home page) | `PathwayMap` | After M1 so the map links to real pages. |
| M2 | L1.4, L1.5, L1.6 | `Timeline`, `FanOut` | |
| M3 | L1.7, L1.8, L1.9, L1.10 | `DecisionTree`, `PipelineFlow` | |
| M4 | L2.1 to L2.8 + index | `SplitCompare` | Exercises need a local DuckDB file (see open questions). |
| M5 | L3.1 to L3.6 + index | none new | |
| **M6** | L4.1 to L4.8 + `models-tokens-cost/index` | `CostCalculator` | Re-check every price, limit, and default against the docs on the build date (`/learn-review models` first). L4.4 may be built earlier, right after M1, if the learner wants the usage detour. |
| **M7** | L5.1 to L5.10 + `claude-platform/index` | none new | Re-check Managed Agents (beta) and app features (several are rolling out or in beta) on the build date. |

Parallel-build rule (from the hub's CLAUDE.md): components and `custom.css` are edited by one agent at a time; lesson pages can be built in parallel because each lives in its own file. The main session adds each course's sidebar group in `astro.config.mjs` when the course is first built.

### 5.2 Component library

All components: Astro + inline SVG, theme variables from `src/styles/custom.css`, a `title` prop rendered as `figcaption`, pause/play button, click and Enter/Space to jump to a step, a details list (`<ol class="diagram-details">`) as the text equivalent, IntersectionObserver pause offscreen, no autoplay under `prefers-reduced-motion`, an `aria-live` readout ("Step n of m"). Follow `LoopDiagram.astro` for structure and script pattern. Each step's detail text comes from props so lessons supply content.

| Component | Purpose | Key props (suggested) | Used in |
| --- | --- | --- | --- |
| `LoopDiagram` (exists) | Cycle of steps | `title`, `steps[{label, detail}]`, `center`, `stepMs` | L0.1 |
| `SequenceFlow` | Lanes (actors) with animated messages; optional mode band; parked/queued message; "stream" variant for event cards | `lanes[{id, label}]`, `messages[{from, to, label, phase?, kind?: 'call'|'result'|'queued'|'error'|'event'}]`, `band?[{fromStep, label, tone}]`, `notes?[{atStep, text}]` | L0.1, L1.2, L1.9, L2.1, L2.3, L2.5, L3.5, L5.1, L5.2, L5.3, L5.4, L5.7 |
| `ContextMeter` | Stacked bar filling with labelled segments; collapse on compaction; optional second meter; overflow banners | `capacity`, `steps[{label, detail, add?[{label, tokens, group}], collapse?{groups, into:{label, tokens}}, restore?[...], banner?{tone, text}}]`, `secondary?{label}`, `illustrative: boolean` | L0.2, L1.3, L2.2, L4.3, L5.9 |
| `DialSelector` | Discrete positions (ring or slider) with a readout panel and optional qualitative bars; key-cap cue; optional "defaults" toggle | `variant: 'ring'|'slider'`, `positions[{label, readout:{...}, bars?[{label, value}]}]`, `sequence[]`, `outside?[]`, `markerSets?[{label, markers[{name, position}]}]` | L0.3, L0.4, L4.2 |
| `LayerStack` | Stacked layers with variants: `gate` (items drop through), `precedence` (first set layer wins), `map` (tiles with badges), `reveal` (tiers load in turn) | `variant`, `layers[{label, detail, tiles?[{label, badges[], tone}]}]`, `drops?[{label, stopsAt}]`, `scenarios?[]` | L0.3, L0.4, L0.5, L1.3, L1.10, L2.2, L2.6, L3.1, L4.5, L5.5, L5.6 |
| `ComparisonMatrix` | Table with animated row/column highlights, filter chips, optional bar row | `columns[]`, `rows[{label, cells[], detail}]`, `highlightSequence?[]`, `barRow?{label, values[]}` | L0.5, L1.3, L1.8, L3.4, L4.1, L4.6, L5.4 |
| `FileTree` | Directory tree with numbered load-order badges, skipped/on-demand/summarized states | `nodes[{path, badge?}]`, `steps[{label, detail, states:{path: 'loaded'|'skipped'|'ondemand'|'summarized'|'reinjected'}, order?{}}]` | L1.1 |
| `Timeline` | Horizontal timeline; variants `lifecycle` (one lane, event markers, a travelling token, block/pass outcomes) and `lanes` (multiple lanes, fork/end markers, periodic ticks with jitter, stacked request bars, a refilling bucket level) | `variant`, `lanes[{id, label}]`, `events[{lane, at, label, kind: 'marker'|'tick'|'fork'|'end'|'block'|'pass'|'bar'|'level', detail, segments?[]}]`, `tokens?[]`, `sidePanel?` | L1.4, L1.6, L1.8, L4.4, L4.6 |
| `FanOut` | Orchestrator → N workers → fan-in; variants `basic` (with/without toggle), `pipeline` (phases, concurrency counter, queue, per-worker cost bars), `eval` (with/without arms, grader chips) | `variant`, `orchestrator{label}`, `workers[{label, badges[], cost?}]`, `phases?[]`, `limits?{concurrency, depth}`, `steps[]`, `compareToggle?`, `scenarioToggles?[]` | L1.5, L1.7, L2.7, L3.6, L4.8 |
| `DecisionTree` | Question nodes to recommendation leaves; example tasks walk the tree | `root`, `nodes[{id, question|leaf, options[{label, to}]}]`, `walkthroughs[{label, path[]}]` | L1.7, L2.5, L4.8, L5.2, L5.10 |
| `PipelineFlow` | Left-to-right stages with gates and artifacts; optional loop back and split outputs | `stages[{label, detail, gate?}]`, `runs[{label, path[], output}]`, `loopBack?`, `splits?[]` | L1.9, L2.8, L3.3, L3.4, L5.3, L5.8 |
| `SplitCompare` | Side-by-side before/after with callouts appearing in sequence and optional bars | `left{title, body, callouts[]}`, `right{...}`, `bars?[{label, left, right}]`, `steps[]`, `illustrative` | L2.4, L3.1, L3.2, L4.2 |
| `CostCalculator` (new, Track 4) | Interactive estimate of request, run, and monthly cost from model, token counts, caching, batch, data residency, and web searches; stacked bar by cost category; guided steps that flip toggles in order | `prices` (a data object with per-model base, cache write 5 m / 1 h, cache read, output, Haiku long-prompt tier, batch factor, geo factor, web-search price; plus `checkedOn` and `sourceUrl`), `presets[{label, inputs}]`, `steps[{label, detail, set:{...}}]` | L4.5, L4.7, (L5.8, L5.9 exercises) |
| `PathwayMap` | Home/pathway infographic (section 1.4) | `tracks[{id, label, lessons[{id, title, outcome, minutes, href?}]}]`, `edges[{from, to, note}]`, `milestones[]`, `rail[{label, lessons[]}]` | `pathway.mdx`, home |

Why `CostCalculator` is new rather than reused: no existing component takes numeric inputs and computes; a static `ComparisonMatrix` can't show how caching, batch, and model choice compound, which is the core lesson of Track 4. Keep its price table in one data file (for example `src/data/pricing.ts`) so `/learn-review` updates prices in one place. Like the other components it needs keyboard-operable inputs, a text summary of the result, and no motion beyond the guided steps.

Keep data for big diagrams (PathwayMap, ContextMeter steps, CostCalculator prices) in the MDX page or a small `.ts` data file, not inside the component.

---

## 6. Open questions for the learner

Decided by the main session and removed from this list: the hub CLAUDE.md now imports `@AGENTS.md`; the Start-here diagram uses the docs' three phases; course groups are listed explicitly in `astro.config.mjs` in track order.

**Learner decisions, 2026-11-29** (builders: apply these to every exercise):

- **Exercise location**: CI workflow and hook exercises run in this hub repository or a sandbox repository, never in the learner's infrastructure repo. Other exercises ("explain", "plan", read-only analysis) may use the infrastructure repo.
- **Warehouse**: MCP, SDK, and pipeline exercises default to a local DuckDB file. Snowflake is an optional variant ("if you have a read-only dev role").
- **Token cost**: lessons flag token-heavy features (agent teams, dynamic workflows, plugin evals, `/goal` evaluators, effort sweeps, batch and Managed Agents exercises) with a cost note and keep those exercises small. No fixed budget was set.
- **Hooks on Windows**: hook scripts are Python, not bash.

Still open (not blocking M1):

1. **API access for Tracks 4 and 5**: a Claude Console account and API key are needed for the API exercises. Confirm before M6.
2. **Progress tracking**: do you want per-lesson "done" checkboxes on the site (stored in your browser only), or is `docs/progress.md` with `/learn-next` enough?
3. **Track 4 detour**: take L4.4 (where tokens go in a Claude Code session) early, right after Track 0, or keep strict track order?
4. **Claude in Chrome and connectors at work**: may the Track 5 exercises install the Chrome extension and add connectors on the account you use for work, or should those exercises use a personal account?

---

## 7. Unverified items and caveats

- `/doctor prompt-audit` command form (seen in the memory docs text; not verified on the commands page).
- Desktop scheduled tasks page and cloud scheduled tasks details beyond the comparison table (routines page read only in part).
- Plugin creation and manifest details (`plugins/create`, `plugins/overview` not read in full) for L1.10.
- Exact `claude plugin eval` frontmatter keys and CLI flags (L3.6), beyond the concepts summarized.
- MCP: the Inspector launch command; resource and prompt decorators on the Python `MCPServer` class (only `@mcp.tool()` was verified); the stdio `type` value in `.mcp.json` and the `uv run --directory` registration command; whether vendor MCP servers exist for Snowflake, dbt, Airflow, or Databricks (lessons build their own instead).
- `mcp-quickstart` page not read.
- Agent SDK: hooks registration API, structured outputs page, and the SDK MCP page were not read.
- Track 4: the per-message effort page (`effort-per-message`) was linked from the effort page but not read; the "measure lower effort on the most capable model before building a cascade" and "cost per completed task" guidance come from the bundled Claude API reference, not a public page (labelled as practice in L4.7 and L4.8).
- Track 5: `working-with-messages`, the MCP connector page, the Managed Agents quickstart (SDK method names), the new-projects page (`claude-projects`), and the Claude Code Chrome page (`chrome`) were linked but not read. App features (chat and Cowork merging, new projects, Sheets and Whiteboards) are rolling out or in beta and change quickly. The four "should I build an agent" criteria in L5.10 come from the bundled Claude API reference.
- Help-center articles (support.claude.com) were read through summaries of the pages; re-read the live articles before quoting app details.
- Windows specifics for hook commands and `$CLAUDE_PROJECT_DIR` expansion.
- Many behaviours are version-gated in the docs (`v2.1.xxx`); pages avoid version numbers.
- Note for builders: Claude Code effort defaults (medium for Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) differ from the raw API defaults (high for Fable 5.2 and Sonnet 5.5). Both are verified; keep them separate (L0.4, L4.2).
- Resolved since v1: Starlight sidebar ordering (decided: explicit groups); Managed Agents (now read from the overview page); effort, batch processing, and prompt caching pages (now read); `/cost` (an alias of `/usage`, per the commands page).

---

## 8. Sources (all URLs relied on, retrieved 2026-11-29)

Claude Code (code.claude.com):
- https://code.claude.com/docs/llms.txt (index)
- https://code.claude.com/docs/en/how-claude-code-works
- https://code.claude.com/docs/en/context-window
- https://code.claude.com/docs/en/model-config
- https://code.claude.com/docs/en/permission-modes
- https://code.claude.com/docs/en/permissions
- https://code.claude.com/docs/en/memory
- https://code.claude.com/docs/en/skills
- https://code.claude.com/docs/en/hooks-guide (and the hooks reference it links: https://code.claude.com/docs/en/hooks)
- https://code.claude.com/docs/en/sub-agents
- https://code.claude.com/docs/en/agents
- https://code.claude.com/docs/en/workflows
- https://code.claude.com/docs/en/agent-teams
- https://code.claude.com/docs/en/worktrees
- https://code.claude.com/docs/en/sessions
- https://code.claude.com/docs/en/scheduled-tasks
- https://code.claude.com/docs/en/routines
- https://code.claude.com/docs/en/goal
- https://code.claude.com/docs/en/headless
- https://code.claude.com/docs/en/github-actions
- https://code.claude.com/docs/en/mcp
- https://code.claude.com/docs/en/features-overview
- https://code.claude.com/docs/en/best-practices
- https://code.claude.com/docs/en/plugin-evals
- https://code.claude.com/docs/en/costs (v2)
- https://code.claude.com/docs/en/prompt-caching (v2)
- https://code.claude.com/docs/en/commands (v2)
- https://code.claude.com/docs/en/platforms (v2)
- https://code.claude.com/docs/en/artifacts (v2)
- https://code.claude.com/docs/en/agent-sdk/overview
- https://code.claude.com/docs/en/agent-sdk/quickstart
- https://code.claude.com/docs/en/agent-sdk/agent-loop
- https://code.claude.com/docs/en/agent-sdk/custom-tools
- https://code.claude.com/docs/en/agent-sdk/subagents

Model Context Protocol (modelcontextprotocol.io):
- https://modelcontextprotocol.io/docs/learn/architecture
- https://modelcontextprotocol.io/docs/develop/build-server

Claude Platform (platform.claude.com):
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- https://platform.claude.com/docs/en/test-and-evaluate/develop-tests
- https://platform.claude.com/docs/en/build-with-claude/structured-outputs
- https://platform.claude.com/docs/en/about-claude/models/overview
- https://platform.claude.com/docs/en/about-claude/pricing (v2)
- https://platform.claude.com/docs/en/api/rate-limits (v2)
- https://platform.claude.com/docs/en/build-with-claude/effort (v2)
- https://platform.claude.com/docs/en/build-with-claude/thinking (v2)
- https://platform.claude.com/docs/en/build-with-claude/context-windows (v2)
- https://platform.claude.com/docs/en/build-with-claude/token-counting (v2)
- https://platform.claude.com/docs/en/build-with-claude/batch-processing (v2)
- https://platform.claude.com/docs/en/build-with-claude/prompt-caching (v2)
- https://platform.claude.com/docs/en/api/overview (v2)
- https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview (v2)
- https://platform.claude.com/docs/en/build-with-claude/files (v2)
- https://platform.claude.com/docs/en/build-with-claude/streaming (v2)
- https://platform.claude.com/docs/en/managed-agents/overview (v2)

Claude Help Center (support.claude.com) (v2):
- https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities
- https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome
- https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them
- https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude
- https://support.claude.com/en/articles/9517075-what-are-projects

Also consulted: the Claude API reference bundled with Claude Code's `claude-api` skill (model table cached 2026-11-03), for the tool runner, mid-conversation system messages, the cost-optimization guidance in L4.7 and L4.8, and the agent criteria in L5.10. Linked but not read (marked [VERIFY] where used): `desktop-scheduled-tasks`, `plugins/overview`, `plugins/create`, `mcp-quickstart`, `agent-sdk/mcp`, `agent-sdk/hooks`, `agent-sdk/structured-outputs`, `effort-per-message`, `working-with-messages`, `mcp-connector`, `managed-agents/quickstart`, `claude-projects`, `chrome`.
