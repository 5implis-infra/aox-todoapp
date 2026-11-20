---
name: aox-dashboard
description: Start the aox core dashboard, the project's dev process and the tunnel that serves the dashboard on the phone; use it when the user wants to follow the execution or reach the dashboard from outside.
---

# aox-dashboard

Starts the dashboard (the phases, the turns, the chat with the Central and the permission requests), the project's dev
process together with it and, when the project uses one, the Cloudflare Tunnel that serves the dashboard on the
phone. All of them run in a terminal of the user's own, outside the sandbox, where the port is reachable from the
browser.

## When

When the user wants to follow the execution, after the Central starts, or to use the dashboard on the phone.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/skills/aox-prepare/references/preparation.md`: Step 6b, the dashboard on the phone.
- `.aox/core/manual-steps.md`: the terminal and the tunnel settings of this project.

## Commands

- `node .aox/core/kit/bin/aox.mjs core dashboard .` (or `pnpm run aox:dashboard`, when the project has the scripts): the dashboard at `http://localhost:4508`; `--open` opens the browser.
- `node .aox/core/kit/bin/aox.mjs core dev .` (or `pnpm run aox:dev`): the dev process, the dashboard and the tunnel in one terminal.
- `node .aox/core/kit/bin/aox.mjs core tunnel`: checks the Cloudflare CLI and lists the domains; `--hostname <host>` shows what it would create, and with `--apply` creates the tunnel and writes `dashboard.tunnel`; `--off --apply` removes it.
- `node .aox/core/kit/bin/aox.mjs core watch`: the turn log in the terminal, in place of the dashboard.
