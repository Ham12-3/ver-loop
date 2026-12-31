---
name: before-after
description: Take matching before and after screenshots of a UI change on desktop and mobile, plus a short video of the new flow, with Playwright. Use after prove-it for any change users can see, or when the user asks for before and after pictures.
---

# Before and after

## Steps

1. **Is there a UI change?** Look at the diff against `origin/main`. A UI change is anything that alters what a user sees or does: components, pages, styles, wording, or an API result shown on a page.
   - No UI change: add `## Before and after` with "No UI change, skipped because ..." to `.evidence/evidence.md` and go to **Next**.

2. **Start main.** Create a clean copy, install, build and start it on a free port.
   ```
   git fetch origin main
   git worktree add --detach .claude/worktrees/base-<slug> origin/main
   ```
   Run this from the main checkout, so the copy sits next to the feature's worktree.

3. **Start this branch** on another free port, from its own build. Start both apps the same way, so the only difference is the change.

4. **Write a flow file** at `.evidence/flow.mjs` with made-up test data only:
   ```js
   // Optional. Runs on both versions before the screenshot, so it may only use what main already has.
   export async function setup(page) {}

   // Runs on this branch only and is recorded. Show the main path and one failure case.
   export default async function flow(page) {}
   ```

5. **Capture**, from the feature worktree:
   ```
   node .claude/skills/before-after/capture.mjs --before http://127.0.0.1:<main port> --after http://127.0.0.1:<branch port> --path / --flow .evidence/flow.mjs --out .evidence/shots
   ```
   This saves `before-desktop.png`, `before-mobile.png`, `after-desktop.png`, `after-mobile.png` and `flow.webm`, and prints any browser console errors.

6. **Look at every picture.** Open all four files. Check that the change shows, nothing else moved, and nothing is cut off on mobile. Write one line about each under `## Before and after` in `.evidence/evidence.md`, with the file paths and any console errors.

7. **Clean up.** Stop both apps (only the ones you started) and run `git worktree remove .claude/worktrees/base-<slug>`. Never use `--force`.

**Never upload the pictures or video** to an image host, a gist, a PR or anywhere else public, and never commit them. They stay in `.evidence/`, which git ignores. The PR describes them in words.

## Pass or fail

Pass when all four screenshots and the video exist, you have looked at the screenshots, and there is no layout fault or console error that main does not also have. Skipping with a written reason also passes.

Fail: fix the code, run `prove-it` again, then retake everything.

## Next

- Feature workflow: call `open-pr`.
- Called from `review-loop`: return to it.
- Called by itself: show the user the pictures and suggest `open-pr`.

## Safety

Never merge, deploy, force push or run a production migration. Never take pictures of real user data.
