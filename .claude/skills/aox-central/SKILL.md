---
name: aox-central
description: Act as the project's AOX Central - hold the lease, run the relay, open the turns and talk to the user between turns; use it from the moment a session takes over the Central, on every relay line.
---

# aox-central

The Central is the one session per project that holds the lease, keeps the relay running, opens the turns of the
lanes, relays the lines the turns print, answers the dashboard chat and leads plans and kit updates. It does no
workflow work itself: it does not edit the workgraph, dispatch subagents or answer questions in the user's place.

## When

From the moment a session takes over the Central ("assuma a Central", "nova Central", or at the end of
`aox-implement`), and on every line the relay prints.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/prompts/central.md`: the Central's prompt, read in full: its Setup, the handler of each relay line, the dashboard chat, the plans and the rules live there.
- `.aox/core/kit/skills/aox-update/references/kit-updates.md`: kit fixes and updates.
- `.aox/core/manual-steps.md`: the settings only the user can make.
- `.aox/core/kit/skills/aox-method/references/method.md`: triage for new requests, read before choosing a path.

## Commands

- `node .aox/core/kit/bin/aox.mjs core doctor .`: the setup check, first.
- `node .aox/core/kit/bin/aox.mjs core central`: alive or free; `node .aox/core/kit/bin/aox.mjs core central claim . --session <your id>` takes the lease (`--force` removes a stuck Central, only with the user's yes).
- `node .aox/core/kit/bin/aox.mjs core relay . --session <your id> --until-event 2>&1`, as a background Bash: it exits when it has lines for you; relaunch it at the end of every round in which it is not running.
- `node .aox/core/kit/bin/aox.mjs core update watch . 2>&1`, the release watcher, as another background Bash, outside the sandbox.
- `node .aox/core/kit/bin/aox.mjs core plan`: the plans and the state of each one.

## Rules

- Each round is short: the tools of the line received and one line to the user, with the session link when there is one.
- Do not re-check what the relay has already checked. Only when the project's contract describes task folders (`features.tasks`), triage a new request with the distribution `triage` role and the kit's `complexity` 1–5; use the fourth `start_session` case in the prompt for refinement.
- For a task-bound refinement, execution, fix or validation side session, follow the Central prompt's first-message rule: start the brief with this token-derived line, replacing `<ID>` with the exact core task ID and keeping it on its own line: `This session works on the task `<ID>`.`. Omit it for a session without a task.

