# AI Learning Hub

Animated, hands-on lessons for using Claude well, tailored to a data engineer.

**Site:** https://phattran01.github.io/ai-learning-hub/

## What is here

- **Courses** on Claude Code workflows, agents and MCP, and prompting and evaluation, each built around animated diagrams.
- **A learning pathway** designed for one learner's stack (Python, SQL, dbt, Airflow, Spark, Snowflake, Terraform, AWS).
- **A Build journal** that documents how the site itself is built with Claude, decision by decision.

## Run it locally

Requires Node 22.23.4 or newer.

```
npm install
npm run dev
```

Then open http://localhost:4321/ai-learning-hub/.

## How it is built

Astro + Starlight, deployed to GitHub Pages by GitHub Actions on every push to `main`. Lessons are planned by Claude Opus at high effort and built by Claude Opus at medium effort. See [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md), and the Build journal on the site.
