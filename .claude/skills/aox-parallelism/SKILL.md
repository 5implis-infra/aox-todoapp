---
name: aox-parallelism
description: Report on the parallelism of a plan - the phase graph and what actually ran at the same time; use it when the user asks which phases can run together or how the parallel phases went.
---

# aox-parallelism

Shows the phase graph of a plan (levels, width, critical path, lane ceiling, the overlap of the Areas) and the
parallelism that happened (the rounds, the waits, the acceptance and the slot). The registries and the lane isolation
are in `aox-lanes`.

## When

When the user asks which phases can run together, or how the parallel phases went.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/skills/aox-lanes/references/parallelism.md`: registries and lane isolation, the other side of the same subject.

## Commands

- `node .aox/core/kit/bin/aox.mjs core plan graph <slug>`: levels, width, critical path, Area overlap and the lane ceiling; `--json` for the object.
- `node .aox/core/kit/bin/aox.mjs core parallelism [<slug>]`: the report of the parallelism that happened; `--phase <N>` for one phase, `--json` for the object.
