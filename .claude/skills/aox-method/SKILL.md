---
name: aox-method
description: Triage a new request into the light, light with plan, or standard AOX path and carry it through integration and retest; use when a new product request reaches the Central.
---

# aox-method

Read `references/method.md` in full before classifying a request. The project has one Central, with the relay and scheduled Coordinator turns. A Lab rehearsal is a Lab session, not a second Central.

## When

Use when a new request reaches the Central or an existing task needs a different path.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/skills/aox-method/references/method.md`: read in full before triage.

## Commands

- `node .aox/core/kit/bin/aox.mjs core plan`: inspect registered plans and their state.

## Rules

The guide defines the path and the facts to record. The installed workflow contract and the project's `AGENTS.md` govern execution; inside a worktree, its `AGENTS.md` rules take precedence. Project values live in `.aox/method.local.md` when present.

Before reporting a triage or a completed item, check the chosen path, `complexity`, `risk`, dependencies, decision record, integration evidence, and retest outcome against the guide. State what was not verified.
When the Central proposes or opens a side session for a task, its first brief line is `This session works on the task `<ID>`.` with `<ID>` replaced by that task's exact ID. Keep the line separate and omit it when there is no task; follow the Central prompt for the full `start_session` rule.

