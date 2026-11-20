---
name: aox-lanes
description: Run phases in parallel lanes safely - the registries, the isolation each lane needs and the environment check; use it with limits.lanes above 1, on the lanes pending items of the update, and when the user wants more lanes.
---

# aox-lanes

Sets up what parallel lanes need: the registries (D50), the files many items only append a line to; the isolation of
the lanes (D49, D51), what the project isolates per worktree (port, database, state folders); and the environment
check. What does not exist yet becomes a phase item, never an edit by this session.

## When

With `limits.lanes` above 1, on the pending items `Registros (D50)` and `Isolamento das faixas (D49, D51)` of the
update, and when the user wants more lanes (the `LANES` line the relay takes to the Central).

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/skills/aox-lanes/references/parallelism.md`: the guide, read in full and followed step by step.

## Commands

- `node .aox/core/kit/bin/aox.mjs core parallelism registry`: the registries; `node .aox/core/kit/bin/aox.mjs core parallelism registry add <path…>` simulates, and with `--write` writes and commits on `main`, outside the sandbox, with the user's yes.
- `node .aox/core/kit/bin/aox.mjs core lanes`: the lane of each phase; `node .aox/core/kit/bin/aox.mjs core lanes --lanes <n> --apply` writes `limits.lanes` (1 to 9), followed by `node .aox/core/kit/bin/aox.mjs core render`, both outside the sandbox.
- `node .aox/core/kit/bin/aox.mjs core lanes --env-check`: runs the project's environment check (`stack.env_check`).
- `node .aox/core/kit/bin/aox.mjs core doctor`.
