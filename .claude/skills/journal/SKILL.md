---
name: journal
description: Write the Build journal entry for the current working session and update the decisions log. Run at the end of every session that changed the repository, or when the user runs /journal.
---

# Write the Build journal entry

The Build journal is how this project documents everything it does (AGENTS.md rule 1). Each session that changed the repository gets one entry.

## Steps

1. Collect what changed: run `git status` and `git diff --stat` (plus `git log` for commits made this session) and review the conversation.
2. Create `src/content/docs/journal/YYYY-MM-DD-<short-topic>.md` using today's date. If an entry for the same date and topic exists, add to it instead.
3. Give it frontmatter: `title: "YYYY-MM-DD: <Topic>"`, a one-line `description`, and `sidebar.order` one higher than the newest existing entry.
4. Use these sections, in this order:
   - **Goal**: one or two sentences.
   - **What we did**: numbered steps. Link each decision as `[D-00N](../decisions/#anchor)`.
   - **Claude features used, and what they teach**: a table with the columns Feature, How it was used here, and Where it is taught. Link lessons once they exist.
   - **Problems and fixes**: what broke, the cause, and the fix. Leave nothing out, because this is where most of the learning is.
   - **Next**: the open items.
5. For each decision that is hard to reverse (stack, structure, workflow, a dependency, a setting), add an entry to `src/content/docs/journal/decisions.md` with the next D-number, date, status, the decision, **Why**, and what was considered. Never delete an old decision; mark it superseded.
6. Run `npm run build` and fix any broken links before finishing.
7. Report the entry's path and the decisions you added.
