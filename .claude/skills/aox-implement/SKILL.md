---
name: aox-implement
description: Put a registered aox core plan to run - check it, activate it, take over the project's Central and carry on as the Central; use it on "implemente o plano <slug>" and "assuma a Central".
---

# aox-implement

Checks that the plan is ready, activates it, takes over the Central (replacing a live one, which also renews a Central
with a large context), starts the app and the dashboard, points out the manual steps and goes on as the Central.
Invoked as `/aox-implement <slug>`, `$ARGUMENTS` is the slug of the plan; empty, with more than one plan you ask
which one, with the list, and with only one you use it and say which. "Assuma a Central" follows this skill with the
plans that are already active.

## When

"implemente o plano `<slug>`" (or "implementa o `<slug>`", "implemente o `<slug>`", "executa o plano", "roda o plano",
"inicia o plano", "começa o `<slug>`", "continue o plano", "retome o plano", "retoma a implementação", "assuma a
Central", "vira a Central", "seja a Central", "nova Central").

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/skills/aox-implement/references/implement.md`: the guide, read in full and followed step by step.
- `.aox/core/prompts/central.md`: the Central's prompt, which this session follows from then on.
- `.aox/core/manual-steps.md`: the settings only the user can make, shown one section at a time.

## Commands

- `node .aox/core/kit/bin/aox.mjs core plan`: the plans and the state of each one.
- `node .aox/core/kit/bin/aox.mjs core plan activate <slug> --write`: outside the sandbox, with the user's yes; it commits the config on `main`.
- `node .aox/core/kit/bin/aox.mjs core central` and `node .aox/core/kit/bin/aox.mjs core central claim . --session <your id>`: a live Central is replaced only with the user's yes (`--force`).
- `node .aox/core/kit/bin/aox.mjs core lanes` and `node .aox/core/kit/bin/aox.mjs core lanes --lanes <n> --apply`: the lanes and their number.
- `node .aox/core/kit/bin/aox.mjs core dev .`: the app and the dashboard, in an app terminal, outside the sandbox.
