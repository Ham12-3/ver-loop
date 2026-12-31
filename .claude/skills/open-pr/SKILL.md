---
name: open-pr
description: Commit, push and open a pull request in short, plain English with the evidence that it works. Use when a proven change is ready for review, or when the user asks to open or update a PR.
---

# Open PR

## Steps

1. **Check you are ready.**
   - You are on a feature branch, not `main`.
   - `.evidence/evidence.md` exists. Stage the feature's files by name, run `git write-tree`, and compare it with "Proven tree". If the file is missing or the IDs differ, the evidence is out of date: run `prove-it` first.

2. **Check what will be public.** Read `git diff --cached` in full and `git status`. Stop if you see a secret, a real `.env` file, personal data, anything from `.evidence/`, or an unrelated change.

3. **Commit** with a short message in plain English: what changed, then why if it is not obvious. Then check that `git rev-parse "HEAD^{tree}"` equals the proven tree.

4. **Push** with `git push -u origin HEAD`. If it is rejected, find out why. Never force push.

5. **Open the PR** against `main`. Write the body to `.evidence/pr-body.md`, then:
   ```
   gh pr create --base main --title "<what changed>" --body-file .evidence/pr-body.md
   ```
   If the branch already has a PR, update it with `gh pr edit --body-file` instead of opening another.

   ```
   ## What changed
   One to three sentences.

   ## Why
   The need behind it.

   ## Acceptance criteria
   - [x] AC1 ...

   ## How it was tested
   Each command and its result, then what was tried in the running app, including the failure case.

   ## Evidence
   Before and after in words, or "No UI change". Say that the pictures and video are kept on the author's machine.

   ## Risks
   What could go wrong, what was not tested, and how to undo it.
   ```
   Short sentences. No hype. Tick a criterion only if the evidence shows it.

## Pass or fail

Pass when the PR is open against `main`, its latest commit is the one you proved, and every part of the body is filled in from the evidence file. Check with `gh pr view --json url,state,baseRefName,headRefOid,body`.

## Next

Call `review-loop`. When called by itself, still call it, unless the user asked only for the PR.

## Safety

Never merge, turn on auto-merge, deploy, force push or run a production migration. The user clicks merge.
