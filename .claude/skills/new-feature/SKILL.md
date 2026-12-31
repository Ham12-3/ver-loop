---
name: new-feature
description: Start and build a feature, fix or other code change from a plain description, in its own branch and worktree, then take it through proof, PR and review. Use whenever the user describes something to add, change or fix in this repo's code.
---

# New feature

First step of the feature workflow: **new-feature** (with code-structure) → prove-it → before-after → open-pr → review-loop.

The user looks at the result only at the end. Do not stop between steps unless a step below says to ask.

## Steps

1. **Write acceptance criteria.** Restate the request as 2 to 6 short, testable statements, numbered AC1, AC2 and so on.
   - Include at least one failure or edge case.
   - Add a "Not included" line for anything nearby that you are leaving out.
   - Show the list to the user and carry on. Ask only if two readings of the request would lead to clearly different features.

2. **Create the branch and worktree** from the latest main. If the default branch has another name, use that name wherever these skills say `main`.
   ```
   git fetch origin main
   git worktree add .claude/worktrees/<slug> -b feature/<slug> origin/main
   ```
   Do all later work inside that worktree. Leave the user's own checkout as it is.

3. **Save the criteria** to `.evidence/criteria.md` inside the worktree. Check that `git check-ignore .evidence` prints a match, so evidence is never committed.

4. **Install dependencies** with the repo's package manager and its locked install (here: `pnpm install --frozen-lockfile`).

5. **Check env files.** If `.env.example` exists, compare its variable names with what is set. Tell the user which names are missing. Never print, copy into chat or commit a value.

6. **Build it.** Call `code-structure` for the rules, then write the smallest change that meets every criterion.
   - Need a new dependency or a paid service? Stop and ask first.

## Pass or fail

Pass when all of these are true:
- `.evidence/criteria.md` exists and every criterion has code behind it.
- The work is on its own branch, in its own worktree, cut from the latest `origin/main`.
- `git status` in the worktree lists only files this feature needs.

Fail: fix it, or tell the user what blocks you. Do not move on.

## Next

Call `prove-it`.

## Safety

Never merge, deploy, force push or run a production migration. The user clicks merge.
