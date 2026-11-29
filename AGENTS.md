# AGENTS.md

Shared rules for any AI agent (Claude, Codex, others) working in this repository. CLAUDE.md adds the Claude-specific workflow on top.

## What this project is

AI Learning Hub: a GitHub Pages site (Astro + Starlight) that teaches one learner, a data engineer, how to use Claude through animated diagrams and infographics. The learner is described in [docs/learner-profile.md](docs/learner-profile.md). The course plan is in [docs/plan/learning-pathway.md](docs/plan/learning-pathway.md).

## Layout

| Path | What it holds |
| --- | --- |
| `src/content/docs/` | Site pages (Markdown/MDX). Folder paths become URLs. |
| `src/content/docs/courses/<course>/<lesson>.mdx` | One lesson per page. |
| `src/content/docs/journal/` | Build journal: dated entries and the decisions log. |
| `src/components/diagrams/` | Reusable animated diagram components (Astro + SVG). |
| `src/styles/custom.css` | Site and diagram styles, using Starlight theme variables. |
| `docs/` | Working files that are not pages: learner profile, course plan (`plan/`), progress tracker, accuracy reviews (`reviews/`). |
| `.claude/` | Claude Code agents and skills (the `/learn-*` commands) for this project. |
| `.github/workflows/deploy.yml` | Builds and deploys to GitHub Pages on every push to `main`. |

## Rules

1. **Document everything.** Every working session ends with a Build journal entry, and every decision that is hard to reverse goes in the decisions log (`src/content/docs/journal/decisions.md`). If it is not written down, it did not happen.
2. **Accuracy over recall.** Lessons about Claude features must match current official documentation (code.claude.com/docs, docs.claude.com, modelcontextprotocol.io). Link the source in the lesson. Flag anything unverified.
3. **Reuse diagram components.** Before writing a new diagram, check `src/components/diagrams/`. New diagrams should be reusable components with props, not one-off SVG pasted into a page.
4. **Diagrams must be accessible.** Use theme variables for color (light and dark), give every diagram a text equivalent (the step details list), support keyboard use, and respect `prefers-reduced-motion`.
5. **Examples use the learner's stack**: Python, SQL, dbt, Airflow, Spark, Databricks, Snowflake, Terraform, AWS, GitHub Actions.
6. **Links respect the base path.** The site is served under `/ai-learning-hub/`. Use relative links between pages, or include the base in absolute links.
7. **The build must pass** (`npm run build`) before anything is committed.

## Commands

```
npm install          # once
npm run dev          # local preview at http://localhost:4321/ai-learning-hub/
npm run build        # production build into dist/ (must pass before commit)
npm run preview      # serve the built site
```

When an agent starts the dev server, run it in the background (`npx astro dev --background`; manage it with `astro dev stop`, `astro dev status`, `astro dev logs`).

Requires Node 22.23.4 or newer (Astro 7).

## References

- Starlight: https://starlight.astro.build
- Astro: https://docs.astro.build (components, content collections, styling)
