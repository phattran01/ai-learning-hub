---
name: learn-build
description: Build one or more lessons that are already planned in docs/plan/learning-pathway.md into pages, in parallel where possible. Run when the user types /learn-build <lesson slugs | course | next>.
argument-hint: "<lesson-slug ...> | <course> | next"
disable-model-invocation: true
---

# /learn-build: turn planned lessons into pages

Target: $ARGUMENTS

1. Resolve the target against `docs/plan/learning-pathway.md`:
   - one or more lesson slugs: build those;
   - a course name: build every unbuilt lesson in it;
   - `next` (or empty): build the next unbuilt lessons in the plan's build order, up to 3.
   A lesson is unbuilt if its page does not exist under `src/content/docs/courses/`. If a slug has no spec, say so and suggest `/learn-add`.
2. Check which diagram components each lesson needs. Lessons that need a component that does not exist yet go first, one builder per new component. Lessons that reuse existing components run together in parallel.
3. Start the dev server in the background first (`npx astro dev --background`). Parallel builders must not run `npm run build` (they would collide in `dist/`); tell them to check their page on the dev server instead, and to edit only their own lesson file. Start one `page-builder` (Opus, medium effort) per lesson. Never let two builders edit the same file. If a course is new, first create its `index.mdx` overview yourself and add its sidebar group inside the `Courses` group in `astro.config.mjs`, in track order: `{ label: '<n>. <Course title>', collapsed: true, items: [{ autogenerate: { directory: 'courses/<course>' } }] }`.
4. Verify once all builders finish: `npm run build` must pass. Open each new page in the browser pane, click through each diagram, check the console, check internal links, check for sideways scroll at 375px, and stop the server.
5. Update `docs/progress.md` (new lessons as `not started`), run the `journal` skill, and commit locally on a branch named `learn/<course-or-slug>`.

Report the pages built, the verification results, and anything a builder could not follow in its spec.
