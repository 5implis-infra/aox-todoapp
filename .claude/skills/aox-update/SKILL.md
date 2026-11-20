---
name: aox-update
description: Update the AOX kit of a project from the Central, and send kit fix requests to the "fix" session; use it on the UPDATE, KIT and RELEASE relay lines and when the user asks to update the kit.
---

# aox-update

Runs the kit update in the Central: the release watcher's notice, the user's approval and the window, the simulation
with the CHANGELOG, the `--apply` with the migrations, the harness and the `render` at the end, and what to do after
it. Also writes the `FIX` request to the kit's "fix" session and reads its `RELEASE` answer.

## When

On the relay lines `UPDATE · …`, `KIT · …` and `RELEASE · …`, when the user asks to update the kit, or when the
Central finds a problem in the kit.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/skills/aox-update/references/kit-updates.md`: the guide, read in full and followed step by step.
- `.aox/core/prompts/central.md`: the handler of each `UPDATE`, `KIT` and `RELEASE` line.

## Commands

- `npx -y github:5implis-infra/aox#v<installed version> update`: the simulation, outside the sandbox (the repository is private and the token is in the keyring): the CHANGELOG between the versions, the migration queue and what the `render` changes; `--version <X.Y.Z>` for another version.
- `npx -y github:5implis-infra/aox#v<installed version> update --apply`: outside the sandbox; backs up, swaps the kit, runs the queue, the `render`, `wg check` and `doctor`, writes `.claude/agents`, `.claude/skills` and `.claude/commands` when they diverge, and commits. Destination folders without write permissions fail an initial write probe before the kit swap (classified as `blocked`); running outside the sandbox unblocks it. A user-edited harness file is kept with a warning (`harness --write --force`). `update --force` does not overwrite edited harness files. A major with an open phase exits 75, with or without a Central, unless `--force`.
- `node .aox/core/kit/bin/aox.mjs core update approve <version>` and `node .aox/core/kit/bin/aox.mjs core update approve <version> --skip`: the user's yes, or "not now", for the window.
- `node .aox/core/kit/bin/aox.mjs core update status`: installed, latest, approval, pause and running update.
- `node .aox/core/kit/bin/aox.mjs core update watch .` and `node .aox/core/kit/bin/aox.mjs core update check .`: the release watcher and one query now, both outside the sandbox.
- `node .aox/core/kit/bin/aox.mjs core update --rollback <backup>`: shows the `git reset`s; `--yes` runs them, outside the sandbox.
- `node .aox/core/kit/bin/aox.mjs core update tasks --skip`: after the update, when the user refuses to update the scheduled tasks the `TASKS` line asks for (it ends with `OPEN on hold: …` while the relay holds the turns); the relay opens turns again without touching the tasks.

## Rules

- Never apply an update without the approval recorded by the user; the window is the relay's (major between phases, minor and patch between turns).
- A `blocked` probe means destination folders cannot be written; run the update outside the sandbox.
- The update writes harness files when they diverge. A user-edited harness file is kept with a warning (`harness --write --force`); `update --force` does not overwrite it, only `harness --write --force` does.
- After the update: handle the `KIT` line (re-read `.aox/core/prompts/central.md`); the `TASKS` line comes on its own in the next sweep: check the Auto mode of each task it creates or updates, and do what the output lists for after the update.
- A problem in the kit is a `FIX · Todo app · aox <version> · <title>` message to the "fix" session, in the reference's format; nothing is fixed in `.aox/core/kit/`.
