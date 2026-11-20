---
description: "Cloudflare Tunnel na frente do dashboard; --apply cria e grava dashboard.tunnel"
---

Rode `aox core tunnel` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core tunnel $ARGUMENTS
```

Este comando sempre roda fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core tunnel [dir] [--hostname <host>] [--name <n>] [--apply] [--off]`: Cloudflare Tunnel na frente do dashboard; --apply cria e grava dashboard.tunnel
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--hostname <host>`: o hostname público
  - `--name <n>`: o nome do tunnel
  - `--apply`: cria o tunnel e grava dashboard.tunnel
  - `--off`: desliga o tunnel
