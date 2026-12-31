---
name: prove-it
description: Prove a change works with tests, lint, typecheck, build and a real try in the running app, and save the evidence. Use after writing or fixing code, before any PR, or when the user asks "does it work?" or "prove it".
---

# Prove it

**Never say something works without evidence.** Evidence is a command you ran and its result, or something you saw in the running app. "Should work" is a fail.

**Never delete, skip or weaken a test to make it pass.** No `.skip`, no looser assertion, no longer timeout to hide a fault. If a test is truly wrong because the request changed the behaviour, say so in the evidence and quote the criterion that changed it.

## Steps

1. **Load the criteria** from `.evidence/criteria.md`. When called by itself without that file, write the criteria from the user's request and the diff, save them there, and show them.

2. **Test every criterion.** Write or update at least one test for each. For new behaviour, check that the test can fail: run it before the code exists, or break the code for a moment and put it back.

3. **Run every check** the repo has. Read `package.json` or the project docs for the real commands. Here:
   ```
   pnpm lint
   pnpm typecheck
   pnpm test
   pnpm build
   pnpm test:e2e
   ```
   If one fails, fix the cause and run **all** of them again. If the same check still fails after 3 real attempts, stop and tell the user.

4. **Try it for real.** Start the app on a free port and use the feature as a person would, in a browser for UI or with real requests for an API.
   - Do the main path and at least one failure case.
   - Note exactly what you did and what you saw. Check the browser console and server output for errors.
   - Use made-up test data only. Stop the app when you finish, and stop only what you started.

5. **Record which code was proven.** Stage the feature's files by name, check `git status`, then run `git write-tree`. This ID changes if any staged file changes, so `open-pr` can tell whether the evidence is still true.

6. **Save `.evidence/evidence.md`** using this layout. On a rerun, replace the old results.
   ```
   # Evidence
   Proven tree: <git write-tree ID>

   ## Criteria
   | Criterion | Test | Result |

   ## Commands
   | Command | Exit code | Result line |

   ## Tried in the running app
   Main path: what I did, what I saw
   Failure case: what I did, what I saw
   Console and server errors: none, or the text

   ## Not tested
   Anything not covered, and why

   ## Review comments declined
   Added by review-loop, with reasons. Keep this section on a rerun.
   ```
   Copy results from real output. Leave out secrets, tokens and personal data.

## Pass or fail

Pass when every criterion has a passing test, every command exits 0, the main path and a failure case were seen working in the running app, and the evidence file matches the staged code. Anything else is a fail: go back to step 2 or 3.

## Next

- Feature workflow: call `before-after`.
- Called from `review-loop`: if the fix changed what users see, run `before-after` again, then return to `review-loop`.
- Called by itself: report the evidence and suggest `before-after`. Do not open a PR nobody asked for.

## Safety

Never merge, deploy, force push or run a production migration. Never point the app at production data.
