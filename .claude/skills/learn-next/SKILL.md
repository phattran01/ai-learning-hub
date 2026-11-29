---
name: learn-next
description: Show the learner's progress and recommend what to study next; also records lessons as started or done. Run when the user types /learn-next, or says they finished a lesson.
argument-hint: "[done <lesson-slug> | started <lesson-slug>]"
---

# /learn-next: track progress and pick the next lesson

Arguments: $ARGUMENTS

1. If the arguments say `done <slug>` or `started <slug>`, update that row in `docs/progress.md` (status and today's date). If the user finished a lesson, ask for a one-line note on what stuck or what was hard, and record it in the Notes column.
2. Read `docs/progress.md`, `docs/plan/learning-pathway.md` (build order and prerequisites), and `docs/learner-profile.md`.
3. Show a short progress view: lessons done, in progress, and remaining per track, and the time spent if recorded.
4. Recommend the next one or two lessons: prerequisites met, in plan order, weighted toward the learner's focus areas and anything their notes say was hard. If the recommended lesson is not built yet, say so and offer `/learn-build <slug>`.
5. If the learner's notes show a recurring difficulty, suggest a review lesson or a `/learn-add` topic to address it.

This command only writes `docs/progress.md`. Do not commit unless the user asks.
