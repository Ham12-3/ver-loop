---
name: code-structure
description: The code rules for this repo, covering folders, naming, types, error handling and file size. Use before writing or editing code here, and to check whether a change fits the repo's style.
---

# Code structure

These rules describe what the repo already does. If the code and this file disagree, look at the nearest similar file, follow it, and tell the user this file needs updating.

## The rules

**Folders**

| What | Where | Example |
|---|---|---|
| Pages, layout, API routes | `src/app` | `src/app/api/notes/route.ts` |
| React components | `src/components` | `src/components/NoteForm.tsx` |
| Logic with no React in it | `src/lib` | `src/lib/notes.ts` |
| Unit and route tests | `tests/unit` | `tests/unit/notes.test.ts` |
| Browser tests | `tests/e2e` | `tests/e2e/notes.spec.ts` |

**Naming**
- Components: `PascalCase.tsx`, one exported component per file, named export. Only Next.js pages, layouts and config files use a default export.
- Other files: `kebab-case.ts`. Functions start with a verb: `checkNoteText`, `addNote`.
- Fixed limits are `UPPER_SNAKE_CASE` constants, defined once and imported: `MAX_NOTE_LENGTH`.
- Import from `src` with `@/`.

**Types**
- Use `type`, not `interface`. Component props are `<Component>Props`.
- Treat anything from outside (request bodies, parsed JSON) as `unknown` and check it before use.
- No `any`, no `@ts-ignore`, no lint rule switched off to get past an error.

**Error handling**
- A check that can fail in a normal way returns `{ ok: true, ... } | { ok: false, error }`, as `checkNoteText` does. The browser and the API use the same check.
- API routes answer bad input with status 400 and `{ error }`. They never leak a stack trace.
- Client fetch helpers throw when the response is not OK. The component catches it, shows a plain message and keeps what the user typed.

**UI**
- Plain words, no em dashes. Every input has a label. Errors use `role="alert"`.
- Styles go in `src/app/globals.css` and use the existing colour variables.

**Size**
- Aim for files under 150 lines and functions under 40. Split by job, not just to reach a number.

**Always**
- No dead code, commented-out code or unused exports.
- No duplicate helpers. Search `src/lib` before writing one.
- No unrelated changes: no drive-by renames, reformatting or upgrades.
- Comments explain why, not what.

## Steps

1. Read the files you will touch and the closest similar file.
2. Search for an existing helper, type or style before adding one.
3. Write the change, following the rules above.
4. Read your own diff against `origin/main`, including new files, and check each rule.

When called by itself, do steps 1 and 4 on the current changes and report each broken rule with its file and line. Fix them only if the user asked for fixes.

## Pass or fail

Pass when every changed line is needed for the request and no rule above is broken. Otherwise fix it and check again.

## Next

In the feature workflow, call `prove-it` once the code is written. When called by itself, report and suggest `prove-it`.

## Safety

Never merge, deploy, force push or run a production migration. Ask before adding a dependency.
