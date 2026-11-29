---
name: learn-publish
description: Publish committed hub changes to GitHub so the site redeploys. Checks the build, merges the work branch into main, pushes, and confirms the Pages deploy. Run only when the user types /learn-publish.
disable-model-invocation: true
---

# /learn-publish: put the changes live

Running this command is the user's approval to push for this run only.

1. Check `git status`. Uncommitted changes: ask whether to commit them first. Nothing new on the work branch: say so and stop.
2. Run `npm run build`. It must pass.
3. `git fetch origin`. If `origin/main` has commits that the local `main` lacks, stop and tell the user. Do not rebase or force-push.
4. Fast-forward `main` to the work branch (`git checkout main` and then `git merge --ff-only <branch>`). If the fast-forward fails, stop and tell the user.
5. `git push origin main`, and push the work branch too.
6. Watch the "Deploy to GitHub Pages" workflow run for the new commit (`gh run list --workflow deploy.yml --limit 1`, then `gh run watch <id>`). Report the result and the site URL (https://phattran01.github.io/ai-learning-hub/). If it fails, show the failing step's log.
7. If this is the first deploy and the Pages source is not set to GitHub Actions, tell the user. That is a repository settings change and needs their explicit yes.

Report: the commits published, the deploy result, and the links to the changed pages.
