---
name: aox-accept
description: Lead the acceptance validation conversation - the core, the earlier demos, the pre-aox core e2e suites, the level and the acceptance state; use it when update or accept shows an acceptance pending item, and in the Preparation of an existing project.
---

# aox-accept

Conducts, with the user, the decisions of the acceptance validation: the core, where each earlier demo goes, the e2e
suites from before AOX and their `covers`, the level, the slow validations, the acceptance state and the files in
`touches` and `covers`. The CLI writes the config and commits; the project's code changes become phase items, never
edits by this session.

## When

When `aox core update` or `aox core accept` shows an acceptance pending item (`Aceite (D34)`, `PENDING`, the pending items
of the `parallelism` and `files` migrations), and in the Preparation of an existing project.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/skills/aox-accept/references/acceptance.md`: the guide, read in full and followed step by step.
- `.aox/core/kit/playbooks/testing.md`: the marks; only `e2e` has an acceptance step.

## Commands

- `node .aox/core/kit/bin/aox.mjs core accept`: the level, the core, the commands, the delivered steps, the suites from before AOX, the acceptance state and the `PENDING` line.
- `node .aox/core/kit/bin/aox.mjs core accept core add --paths <a,b> --write` (or `remove`): the core (D34).
- `node .aox/core/kit/bin/aox.mjs core accept legacy`, `node .aox/core/kit/bin/aox.mjs core accept legacy add <name> --paths <a,b> --write`, `node .aox/core/kit/bin/aox.mjs core accept legacy remove <name> --write` and `node .aox/core/kit/bin/aox.mjs core accept legacy none --write`: the e2e suites from before AOX (D58), files only in `covers`.
- `node .aox/core/kit/bin/aox.mjs core accept level <minimal|balanced|strict> --write`: the level, only if the user wants it.
- `node .aox/core/kit/bin/aox.mjs core touches` and `node .aox/core/kit/bin/aox.mjs core touches set <ID> --touches <a,b> --covers <a,b|none> --write`: only files in `touches` and `covers`.
- Without `--write`, each command only shows what it would do. With `--write`, it runs in the main checkout, outside the sandbox, with the user's yes, as the reference says.
