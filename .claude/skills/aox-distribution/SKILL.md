---
name: aox-distribution
description: Ask the distribution CLI to elect the harness, model and effort for each task, item or fixed role; use it at every dispatch and session opening.
---

# aox-distribution

Asks the distribution CLI to elect the harness, model and effort for each task, item or fixed role. The skill only
calls the CLI and decides nothing.

## When

At every dispatch of a task or item by the Coordinator, and for a fixed role when a session is opened.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/WORKFLOW.md` §2.1, “Model and effort per role”: the Coordinator's dispatch choices.

## Commands

- `node .aox/core/kit/bin/aox.mjs core distribution pick --item <id> --record --json`: elect the option for a task or item.
- `node .aox/core/kit/bin/aox.mjs core distribution pick --item <id> --reviewer --writer <harness> --writer-model <model> --record --json`: elect the option for a reviewer.
- `node .aox/core/kit/bin/aox.mjs core distribution pick --role <id> --record --json`: elect the option for a fixed role.
- `node .aox/core/kit/bin/aox.mjs core distribution pick --role <id> --plan-level <1-5> --record --json`: elect the option for a fixed role when the role level is plan.
- `node .aox/core/kit/bin/aox.mjs core distribution pick --item <id> --attempt <n+1> --exclude <harness:model:effort> --record --json`: ask again on a runtime quota error, excluding the failed option.

## Rules

- **How to obey:** dispatch on the elected harness, model and effort; never pick another. Overriding is allowed only at the user's request, recorded on the item.
- **Exit codes:**
  - 0: the choice; proceed with the elected option.
  - 4 (`needs_classification`): the item has no specialty or complexity; classify it first, then ask again (the classification command arrives in stage Ecl if it is not in the CLI yet).
  - 3: nobody available; stop the stage and warn the Central.
  - 1: error; report it.
- **Quota error while running:** ask again with `--attempt <n+1>` and `--exclude <harness:model:effort>` of the one that failed.
- **Warning `reviewer_same_harness`:** report it on the item.
