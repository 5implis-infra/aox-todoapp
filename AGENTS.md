# AGENTS.md: Todo app

<!-- aox:begin (gerado pelo AOX; "aox core render" reescreve este bloco) -->
## Execution workflow

For a new request or a change in the product, read `.aox/core/kit/skills/aox-method/SKILL.md` and follow its triage guide. In a worktree, this `AGENTS.md` still governs the work.

- **Execution:** all work follows the [`.aox/core/WORKFLOW.md`](.aox/core/WORKFLOW.md), which defines roles, states, scheduling, validation and resumption. The backlog lives in `.aox/core/workgraph/` and only the Coordinator writes it.
- **Sources of truth:** first `.aox/core/workgraph/` and git; then `docs/product/mvp.md`, `docs/product/stack-validation.md`, `docs/adr/`. Frozen inputs, read-only: `docs/briefing/`, `.aox/core/plan.md`, `.aox/core/plans/`.
- **Do not invent** commands, flags or behavior of third-party tools: check the installed version.
- **Repository scripts:** read the header before running (`sed -n 1,20p <script>`). Do not run one just to discover its usage.
- **Sandbox:** see §2.2 of the `.aox/core/WORKFLOW.md` before running commands that install, delete or use the network.
- **Git:** rules in §4.8 of the `.aox/core/WORKFLOW.md`. Commits in English, in the Conventional Commits format.
- **Secrets:** only in `.env`, never in items, docs, commits or messages.
- **Language:** Every message to the user, including progress narration, status lines and summaries, is written in Portuguese (pt-BR); content in Portuguese (pt-BR). Technical names, slugs and commits in English, Conventional Commits format.

### Workflow requests

A new demand comes in through three requests, at the project root: the brief and the plan may be in the same session, and implementing is in a new session. A fourth request changes a plan already registered. Recognize the request by its meaning, not by the exact words: variations, abbreviations and another order all count. On hearing one of them, read the whole guide and follow it:
- **"registra o brief"** (or "brief", "registra o briefing", "registre o brief", "salva isso como brief", "guarda o brief", "anota como brief", "transforma isso num brief", "cria o brief", "acrescenta ao brief", "inclui no brief `<slug>`"): records what was discussed in this session as a new brief, in `docs/briefing/<slug>/`, or adds a new file to an open briefing (without a plan), and answers with the slug. Guide: `.aox/core/kit/skills/aox-brief/references/brief.md`.
- **"crie um plano para implementar o brief `<slug>`"** (or "crie o plano", "cria um plano", "monta o plano do `<slug>`", "faz o plano do brief", "planeja o `<slug>`", "gera o plano", "plano para o brief", "transforma o brief em plano", "elabora o plano", "elabore o plano do `<slug>`", "escreve o plano", "escreva o plano"): creates the plan in the AOX format, with the same slug. Prompt: `.aox/core/prompts/plan.md`.
- **"implemente o plano `<slug>`"** (or "implementa o `<slug>`", "implemente o `<slug>`", "executa o plano", "roda o plano", "inicia o plano", "começa o `<slug>`", "continue o plano", "retome o plano", "retoma a implementação", "assuma a Central", "vira a Central", "seja a Central", "nova Central"): activates the plan and takes over the Central; if there is a live Central, this session replaces it (it also serves to renew a Central with a large context). Guide: `.aox/core/kit/skills/aox-implement/references/implement.md`.
- **"muda o plano `<slug>`"** (or "altera o plano", "inclui no plano `<slug>`", "acrescenta uma fase ao plano", "mude o plano"): changes the phases that have not opened yet, or adds phases at the end, through `node .aox/core/kit/bin/aox.mjs core plan amend`; the phase in progress changes through the Central, which passes the request on to the lane. Guide: section "Changing a plan" of `.aox/core/kit/skills/aox-plan/references/new-plan.md`.

Without the slug, and with more than one option, ask which one, with the list (`node .aox/core/kit/bin/aox.mjs core plan` for the plans; `node .aox/core/kit/bin/aox.mjs core brief` for the briefs, with each one's plan). With only one, use it and say which. "Assuma a Central" follows the implement guide with the plans that are already active. When the message describes something to build or to change in the product, follow the subject identification of the brief guide; a status or code question triggers nothing.
<!-- aox:end -->

<!-- aox:begin e2e -->
## E2E acceptance

The acceptance specs live in `tests/e2e/` (or the project's `e2e.dir`). Write plain Playwright specs. Each test title includes the `@<ID>` tag for every workgraph item it proves. Use the `aox-e2e-spec` skill to write a spec, then record the spec and the screens it opens with `aox core e2e covers set`. Use `aox core e2e find <ID>` to locate an item's specs. A spec without covers runs on every check.
<!-- aox:end -->

<!-- aox-lab:begin -->
Test sessions (ensaio, lab, sessão, jornada, plano de testes): follow `.aox/lab.md`; the base lives in `.aox/lab/` and changes only through `node .aox/lab/bin/aox-lab.mjs`.
<!-- aox-lab:end -->

<!-- aox-method:begin -->
Requests, triage and dispatch follow the AoX working method: read `../../core/aox/client/method.md` and `.aox/method.local.md` before triaging or dispatching, and `../../core/aox/client/aox.md` for the commands.
<!-- aox-method:end -->

<!-- aox-tix:begin -->
Tickets, bugs, fixes e rodadas deste projeto ficam no AOX Tix. Antes de criar, mudar ou consultar um item ("crie um bug/ticket/fix…"), leia `.aox/tix.md` e use só o comando `node .aox/core/kit/bin/aox.mjs tix`.
<!-- aox-tix:end -->
