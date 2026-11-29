---
name: learn-start
description: Orient at the start of an AI Learning Hub session. Read-only. Reads the plan, progress, journal, reviews, and git state, summarizes where the hub and the learner stand in at most 10 bullets, then asks what to do. Use when a session starts, the user runs /learn-start, or asks "where are we" / "what's next".
---

# /learn-start (read-only)

Do not edit files, build, start agents, commit, or push. Only read (git and read-only `gh` are fine).

1. Read, in this order:
   - `docs/learner-profile.md` (whole file)
   - `docs/progress.md` (whole file)
   - `docs/plan/learning-pathway.md`: section 1.3 (size and pace), section 5.1 (milestones), and section 6 (open questions). Do not read the lesson specs.
   - the newest Build journal entry: the file in `src/content/docs/journal/` with the highest `sidebar.order` (skip `decisions.md`), mainly its **Next** section
   - `src/content/docs/journal/decisions.md`: the newest two decisions only
   - the newest report in `docs/reviews/`, if any: its summary and date
2. Work out what exists. List the lesson pages under `src/content/docs/courses/` (skip each course's `index.mdx`) and compare them with the milestones, so you know which milestone is complete, which is in progress, and which lessons are planned but not built.
3. Check git, read-only:
   ```bash
   git status -sb
   git branch --list "learn/*" "review/*"
   git fetch -q origin
   git log --oneline -1 origin/main
   git rev-list --left-right --count HEAD...origin/main
   ```
   If `origin/main` does not exist yet, the hub has never been published, so say so. Note the current branch, uncommitted changes, and unpublished `learn/*` or `review/*` branches.
4. Check GitHub, read-only:
   ```bash
   gh run list --workflow deploy.yml -L 3 --json conclusion,headSha,createdAt
   gh api repos/phattran01/ai-learning-hub/pages --jq .html_url
   ```
   Note whether the site is live and whether the last deploy passed. If Pages is not enabled or `gh` is not signed in, say so and continue.
5. Check freshness. Find the date of the newest review report. If there is none, or it is more than 30 days old, recommend `/learn-review`. Claude features change quickly.
6. Reply with **at most 10 bullets**:
   - **The hub**: lessons built out of the total planned, the current milestone, and whether the site is live (with the URL and last deploy result);
   - **The learner**: lessons done, in progress, and next up (from `docs/progress.md`), plus the time spent if recorded;
   - **Unfinished work**: an uncommitted change, an unpublished branch, or the **Next** items from the newest journal entry;
   - **Waiting on the user**: open questions from plan section 6 that block the next milestone, and anything else that needs their decision;
   - **Freshness**: the date of the last review, and whether `/learn-review` is due;
   - **Mismatches**: anything the records claim that the files or git contradict (a lesson marked built with no page, a journal "Next" item that is already done);
   - **Suggested next steps**: one or two, each as the exact command (for example `/learn-next`, `/learn-build next`, `/learn-review`, `/learn-publish`).
7. End by asking the user what to do. Do not start work until they answer.

Keep verified facts (from files and git) separate from suggestions.
