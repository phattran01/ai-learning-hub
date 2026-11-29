---
name: learn-add
description: Research a new topic and add it to the hub as a new course or section, from current official docs to a built, verified page. Run when the user types /learn-add <topic>.
argument-hint: <topic> [plan only]
disable-model-invocation: true
---

# /learn-add: research a topic and add it to the hub

Topic: $ARGUMENTS

If no topic was given, ask for one and stop.

## 1. Scope it (main session, inline)

- Read `docs/learner-profile.md`, `docs/plan/learning-pathway.md`, and the list of pages under `src/content/docs/courses/`.
- Decide where the topic fits: a new course, new lessons in an existing course, or an update to existing lessons. If it is already covered, tell the user what exists and ask whether to deepen it instead.
- Split the topic into 2 to 5 research questions or subtopics.
- Tell the user in one line: where it will go, and which agents will run.

## 2. Research (doc-scout, Sonnet, in parallel)

Start one `doc-scout` per subtopic, all in one message so they run in parallel. Each gets the subtopic and its specific questions.

## 3. Plan (course-planner, Opus at high effort)

Give `course-planner` the topic, where it fits, and every doc-scout result in full. It writes the course and lesson specs into `docs/plan/learning-pathway.md` (outline, objectives, diagram specs, data-engineering examples, exercises, self-checks, sources).

Show the user the outline it produced: course, lesson titles, one line each. If the arguments said "plan only", stop here.

## 4. Build (page-builder, Opus at medium effort)

- Start one `page-builder` per lesson. Lessons that do not share files run in parallel. If a new diagram component is needed, build that lesson first (or alone), then the lessons that reuse the component.
- If the course is new, also, yourself: create `src/content/docs/courses/<course>/index.mdx` (the course overview, with `sidebar.order: 0`), and add a group for it inside the `Courses` group in `astro.config.mjs`, in track order: `{ label: '<n>. <Course title>', collapsed: true, items: [{ autogenerate: { directory: 'courses/<course>' } }] }`.

## 5. Verify (main session)

- Run `npm run build`. It must pass.
- Start the dev server in the background, open each new page in the browser pane, play and click through each diagram, and check the console for errors. Stop the server when done.
- Spot-check three facts in the new pages against the doc-scout sources.
- Fix small problems inline. Send bigger ones back to the agent that made them.

## 6. Record

- Add the new lessons to `docs/progress.md` with status `not started`.
- Update the pathway page (`src/content/docs/pathway.mdx`) if a course was added.
- Run the `journal` skill.
- Commit locally on a branch named `learn/<topic-slug>`. Do not push; publishing is `/learn-publish`.

Report: what was added (with links to the files), the build result, what you checked, and which agents ran.
