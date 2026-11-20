---
description: "o dev do projeto, o dashboard e o tunnel num terminal só (pnpm run aox:dev)"
---

Rode `aox core dev` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core dev $ARGUMENTS
```

Este comando sempre roda fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core dev [dir] [--port 4317] [--no-app] [--no-tunnel]`: o dev do projeto, o dashboard e o tunnel num terminal só (pnpm run aox:dev)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--port 4317`: a porta do dashboard
  - `--no-app`: --no-app: sem o dev do projeto
  - `--no-tunnel`: --no-tunnel: sem o tunnel
- `aox core dev restart [dir] [--timeout SECONDS]`: para o dev deste projeto, espera a porta e sobe de novo com as mesmas flags
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--timeout SECONDS`: --timeout <s>: quanto o dev restart espera o dev antigo e a porta (padrão 30)
