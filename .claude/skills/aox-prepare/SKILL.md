---
name: aox-prepare
description: Prepare a project for the AOX workflow, from the folder map to the normalized plan, the parameters, the setup and the harness; use it right after the kit is installed, with the prompt that aox core prepare prints.
---

# aox-prepare

Leads the Preparation of a project: decides between a new project and an existing one, maps the folders, reorganizes
the briefings through the manifest, reviews and normalizes the plan, asks the parameters and sets the project up
(config, contract, workgraph, scheduled tasks, dashboard, the harness in `.claude/`). The CLI writes the config and
moves the files; the agent only proposes and asks.

## When

When the user starts the Preparation, right after the kit is installed: the prompt that
`node .aox/core/kit/bin/aox.mjs core prepare` prints, or the one `install` printed.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/skills/aox-prepare/references/preparation.md`: the guide, read in full and followed step by step.
- `.aox/core/kit/playbooks/testing.md`: the test types and marks the project's commands must cover.
- `.aox/core/kit/playbooks/stack-validation.md`: the stack validation that follows the contact point of phase 1.
- `.aox/core/kit/playbooks/sandbox.md`: what runs outside the sandbox and how to ask.

## Commands

- `node .aox/core/kit/bin/aox.mjs core prepare`: prints this Preparation prompt.
- `node .aox/core/kit/bin/aox.mjs core layout`: the folder map and the code count; `--set key=path` and `--write` write it to the config.
- `node .aox/core/kit/bin/aox.mjs core reorg`: checks the manifest `.aox/core/reorg.md`; `--apply` moves the files and writes the briefing index block.
- `node .aox/core/kit/bin/aox.mjs core init`: writes the config, the generated files, `.aox/method.local.md` and the `phase-N.md` of the first plan; `--dry-run` shows first.
- `node .aox/core/kit/bin/aox.mjs core harness --write`: after `init`, run by the user in their terminal: writes `.claude/agents`, `.claude/skills` and `.claude/commands`, which are committed with the project.
- `node .aox/core/kit/bin/aox.mjs core render`: regenerates the contract, the prompts and the blocks from the config.
- `node .aox/core/kit/bin/aox.mjs core permissions .`: the permission rules missing from `.claude/settings.local.json`; `--write` is run by the user in their terminal to add them.
- `node .aox/core/kit/bin/aox.mjs core plan graph <slug>` and `node .aox/core/kit/bin/aox.mjs core doctor`: the graph of the first plan and the setup check, at the end.

## Rules

- Talk to the user at every decision (`AskUserQuestion`, recommendation first); do not move or delete files on your own.
- Writing commands show what they would do first: run `layout`, `reorg` and `init` without `--write`, without `--apply` or with `--dry-run` before the real run.
- Local commits only, by path, never `git add -A`: the sandbox leaves fake files such as `.mcp.json` and `.claude/*`.
