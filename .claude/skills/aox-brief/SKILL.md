---
name: aox-brief
description: Record what was discussed in the session as a new aox core brief, or add a file to an open briefing; use it on "registra o brief" and when a message describes something to build or change in the product.
---

# aox-brief

Records the conversation of the session as a brief in the briefing folder, under a new slug, or adds a new file to a
briefing that has no plan yet, commits it through the CLI and answers with the slug. It is the first step of a new
demand: brief, then plan, then implement. Invoked as `/aox-brief <slug>`, `$ARGUMENTS` is the slug of the open
briefing to add to; empty, the reference decides between a new brief and an open briefing, and with more than one
option you ask which one, with the list.

## When

"registra o brief" (or "brief", "registra o briefing", "registre o brief", "salva isso como brief", "guarda o brief",
"anota como brief", "transforma isso num brief", "cria o brief", "acrescenta ao brief", "inclui no brief `<slug>`").
Also when a message describes something to build or to change in the product: the subject identification of the
reference decides. A status or code question triggers nothing.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/skills/aox-brief/references/brief.md`: the guide, read in full and followed step by step.

## Commands

- `node .aox/core/kit/bin/aox.mjs core brief`: the briefing folders in `docs/briefing/`, each with its plan.
- `node .aox/core/kit/bin/aox.mjs core brief commit <slug>`: shows the new files of the brief folder and the message; `--write` commits them on the current branch, outside the sandbox (the git hooks).
