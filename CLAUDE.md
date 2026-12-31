# ver-loop

A small notes app used to run and test a build, prove and review loop made of Claude Code skills.

This file describes this repo. If a CLAUDE.md in a parent folder describes a different project, its product rules do not apply here.

## Commands

- `pnpm dev` starts the app
- `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build` are the separate checks
- `pnpm test:e2e` runs the browser tests against the production build, so run `pnpm build` first
- `pnpm check` runs all of the above in order

First time only: `pnpm install`, then `pnpm exec playwright install chromium`.

## Feature workflow

Every feature, fix or other code change goes through these skills in this order. No step may be skipped.

1. `new-feature`: acceptance criteria, branch, worktree, build
2. `code-structure`: the code rules, used while building
3. `prove-it`: tests, checks and a real try in the app, with saved evidence
4. `before-after`: screenshots and video. It decides for itself if there is no UI change
5. `open-pr`: commit, push and open the PR
6. `review-loop`: review, fix and repeat until 5/5, green CI and no open comments, for at most 5 rounds

Asking for a feature is permission to commit, push the feature branch, open the PR and comment on it. Each skill can also be called by itself.

## Safety

- Never merge, deploy, force push or run production migrations. The user clicks merge.
- Never push straight to `main`.
- Ask before adding a dependency or a paid service.
- Never print or commit secrets. Evidence stays in `.evidence/`, which git ignores.
