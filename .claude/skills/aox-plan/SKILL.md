---
name: aox-plan
description: Write a new aox core plan from a brief or an existing plan, register it, or change a registered plan; use it on "crie um plano para implementar o brief <slug>" and "muda o plano <slug>".
---

# aox-plan

Writes a plan in the AOX format (phases, dependencies, estimated items, Area), reviews its structure, registers it
with the CLI and shows the lanes it can use. Also changes a registered plan: the phases that have not opened and new
phases at the end go through `aox core plan amend`; the phase in progress changes through the Central. Invoked as
`/aox-plan <slug>`, `$ARGUMENTS` is the slug of the brief (a new plan) or of the plan (a change); empty, with more
than one option you ask which one, with the list, and with only one you use it and say which.

## When

- "crie um plano para implementar o brief `<slug>`" (or "crie o plano", "cria um plano", "monta o plano do `<slug>`",
  "faz o plano do brief", "planeja o `<slug>`", "gera o plano", "plano para o brief", "transforma o brief em plano",
  "elabora o plano", "elabore o plano do `<slug>`", "escreve o plano", "escreva o plano"): section "From a brief" of
  the reference.
- "muda o plano `<slug>`" (or "altera o plano", "inclui no plano `<slug>`", "acrescenta uma fase ao plano", "mude o
  plano"): section "Changing a plan" of the reference.
- A plan from before AOX, listed as `to-port` in the briefing index: section "From a plan that already exists".

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/skills/aox-plan/references/new-plan.md`: the guide, read in full and followed step by step.
- `.aox/core/prompts/plan.md`: the prompt of the plan session, which the Central proposes as a side session.

## Commands

- `node .aox/core/kit/bin/aox.mjs core plan`: the plans and the state of each one.
- `node .aox/core/kit/bin/aox.mjs core plan add <slug> --name "<Name>" --code <CODE> [--status active] --write`: registers the plan and commits on `main`; without `--write` it only shows.
- `node .aox/core/kit/bin/aox.mjs core plan graph <slug>`: the phase graph and the lanes the plan can use.
- `node .aox/core/kit/bin/aox.mjs core plan amend <slug> --write`: applies an edited plan file, only the phases that have not opened and new phases at the end.
- `node .aox/core/kit/bin/aox.mjs core plan activate|pause <slug> --write`.
- The commands with `--write` commit: run them outside the sandbox, with the user's yes.

## Rules

- For a format-1 standard path, consider confirmed premises, an independent audit of the need and plan, and pre-wave and post-wave reviews when risk warrants them. These are planning steps, not a separate high-rigor profile. A light-with-plan request may yield a valid plan with one task.
- You write only the plan file in `.aox/core/plans/`; the config, the `phase-N.md` files and the commit are written by the CLI. Do not edit code, `.aox/core/workgraph/` or `.aox/core/WORKFLOW.md`.
