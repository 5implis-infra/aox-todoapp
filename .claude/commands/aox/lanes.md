---
description: "faixas: o estado de cada fase. --clean --apply remove as worktrees das faixas já entregues na main (simula sem --apply); --lanes N --apply grava limits.lanes; --env-check roda o stack.env_check no motivo das faixas novas"
---

Rode `aox core lanes` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core lanes $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core lanes [dir] [--apply] [--lanes N] [--clean] [--env-check] [--force]`: faixas: o estado de cada fase. --clean --apply remove as worktrees das faixas já entregues na main (simula sem --apply); --lanes N --apply grava limits.lanes; --env-check roda o stack.env_check no motivo das faixas novas
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--apply`: aplica (sem ele, simula)
  - `--lanes N`: as faixas abertas ao mesmo tempo (1 a 9)
  - `--clean`: remove as worktrees das faixas entregues (com --apply)
  - `--env-check`: roda o stack.env_check
  - `--force`: passa por cima dos bloqueios da migração para as faixas
