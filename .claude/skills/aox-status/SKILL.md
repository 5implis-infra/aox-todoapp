---
name: aox-status
description: Show the state of the project's AOX workflow - plans, lanes, sessions, health, the Central, the tasks, the acceptance, the update and the chat; use it when the user asks how the plans or the phases are going.
---

# aox-status

Answers where the workflow is, from one command: the plans and the state of each one, the phases and their lanes, the
sessions, the health, the openings, the Central's lease, the scheduled tasks against the config, the acceptance
state, the update state and the dashboard chat. A status question does not trigger any workflow request.

## When

When the user asks how the plans or the phases are going, or what the Central and the relay are waiting for.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/prompts/central.md`: the relay lines and what each one means, when the user asks about one.

## Commands

- `node .aox/core/kit/bin/aox.mjs core status`: one line each for the project and the kit version, the plans and their state, each lane, the health, the openings, the Central, the scheduled tasks against the config, the update and the chat.
- `node .aox/core/kit/bin/aox.mjs core status --json`: the whole object, with `kit`, `project`, `plans`, `lanes`, `sessions`, `health`, `openings`, `central`, `tasks`, `acceptance`, `update`, `chat` and `extensions`.
- `node .aox/core/kit/bin/aox.mjs core status --since <cursor>`: the logged events after the cursor, one line each (`<cursor> <time> <kind> <text>`).
- `node .aox/core/kit/bin/aox.mjs core status --until-change`: waits for the first change and prints the status then.
- `node .aox/core/kit/bin/aox.mjs core plan`: the plans and the state of each one.
- `node .aox/core/kit/bin/aox.mjs core lanes`: the phases and their lanes.
- `node .aox/core/kit/bin/aox.mjs core dashboard .`: the same, live, in the browser.
