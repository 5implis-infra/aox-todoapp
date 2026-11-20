---
name: aox-e2e-spec
description: Guide an Executor from an e2e acceptance criterion to a tagged Playwright spec, its recorded covers, and an item-scoped run.
---

# aox-e2e-spec

Write or update the Playwright acceptance spec for an item, then record the files it exercises so the kit can decide when that spec must run again.

## When

Use this skill as an Executor when the project config has an `e2e` block and an item's criterion is marked `[aox:accept]` or `[aox:accept: e2e]`. Read the criterion in the item under `.aox/core/workgraph/items/` before writing the test.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/playbooks/testing.md`: the acceptance mark, test naming and the behavior each test must prove.
- The project's `e2e.dir` config gives the spec directory; it defaults to `tests/e2e/`.

## Commands

1. Run `node .aox/core/kit/bin/aox.mjs core e2e find <ID>` to find an existing spec tagged for the item. Read it and the item's `[aox:accept]` criterion.
2. Create a spec in `e2e.dir` or edit the existing one. Put `@<ID>` in each relevant Playwright test title; keep the criterion's `<ID>#<n>` trace name in the title too. Make the test prove the criterion by observable behavior.
3. List the spec and every screen or page file that the test opens or exercises. Run `node .aox/core/kit/bin/aox.mjs core e2e covers set <ID> --spec <spec> --files <screen-a>,<screen-b> --write` with project-relative file paths. Include files only: no folders, globs or paths outside the project. The command updates the item's `covers` where the item lives.
4. Run `node .aox/core/kit/bin/aox.mjs core e2e run --ids <ID>` and report the result with the spec path.

## Rules

The `covers` list is the impact key for a spec. A missing screen can make a changed behavior look passed without rerunning its test: a false green. Inspect the test's navigation and imported pages before recording the list, and update it when the journey changes. A spec without `covers` always runs, and `wg check` flags the omission.
