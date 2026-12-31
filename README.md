# ver-loop

A small notes app, plus six Claude Code skills that build a feature, prove it works, open a PR and get it reviewed before a person looks at it.

## Run the app

```
pnpm install
pnpm exec playwright install chromium
pnpm dev
```

`pnpm check` runs lint, typecheck, unit tests, build and browser tests.

Notes are kept in memory, so they are lost when the server restarts.

## Use the loop

Open Claude Code in this folder and describe a feature, or type `/new-feature` followed by the description. The steps are in [CLAUDE.md](CLAUDE.md) and the skills are in [.claude/skills](.claude/skills).

To use the skills in another repo, copy `.claude/skills` and the "Feature workflow" section, add `.evidence/` and `.claude/worktrees/` to `.gitignore`, and rewrite `code-structure` to match that repo.
