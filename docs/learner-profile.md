# Learner profile

The single input that tailors every course in this hub. Update it as you grow; the course planner reads it first.

Last updated: 2026-11-29

## Who

- Role: data engineer, learning new tools as part of growing in the role.
- Learning style: visual. Animated diagrams and infographics first, text second. Learns by doing real work and documenting it.

## Current toolkit

| Area | Tools |
| --- | --- |
| Languages | Python, SQL |
| Cloud and infrastructure | AWS, Terraform, GitHub Actions |
| Orchestration and transformation | Airflow, dbt |
| Compute and warehouses | Spark, Databricks, Snowflake |

Examples in lessons should use these tools (a dbt model, an Airflow DAG, a Terraform module, a Snowflake query), not generic web-app examples.

## Claude experience

- Uses Claude Code daily on a real infrastructure project (Terraform, AWS, GitHub Actions, Python Lambdas), with CLAUDE.md, AGENTS.md, skills, hooks, and subagents already set up.
- Still wants the fundamentals done properly: what subagents are and when to use them, loops (`/loop`, scheduled and self-paced runs), effort levels, plan mode, context management, and "everything like that".
- So: skip "what is a chatbot", but do not skip the mental models behind features already in use.

## Goal

Learn everything Claude has to offer, and keep it current: the models, effort levels, agents, applications, the API, token usage and cost, and the tooling around them. The hub is reviewed against official documentation regularly (`/learn-review`) so nothing goes stale.

## Focus areas, in priority order

1. Claude Code workflows: CLAUDE.md, skills, hooks, subagents, effort levels, plan mode, loops, sessions and worktrees.
2. Agents and MCP: building agents and MCP servers that connect to data systems (warehouses, orchestrators, catalogs).
3. Prompting and evaluation: writing reliable prompts and testing LLM output quality.
4. Models, tokens, and cost: the model family and when to use each, effort levels, context windows, token usage, prompt caching, batch, and pricing.
5. The wider platform: the Claude API and SDKs, the Claude apps (web, desktop, mobile), artifacts, connectors, and the Claude API inside data pipelines.

Updated 2026-11-29: areas 4 and 5 were added when the learner asked to cover everything Claude offers (previously the API was a later elective).

## Exercise defaults (agreed 2026-11-29)

- CI and hook exercises run in this hub repository or a sandbox, never in the infrastructure repo. The same goes for any step that changes files or settings. Read-only steps (asking questions, `/context`, plan mode without approving) can use the learner's own repos.
- Warehouse exercises use a local DuckDB file. Snowflake is optional.
- Token-heavy exercises carry a cost note and stay small.
- Hook scripts are Python (the learner is on Windows).

## How this hub is built

- Course planning: Claude Opus at high effort.
- Page building: Claude Opus at medium effort.
- Everything is documented in the Build Journal on the site, so building the hub is itself a lesson.
