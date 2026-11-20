---
description: "dashboard local, com o chat de perguntas; --open abre o navegador (pnpm run aox:open)"
---

Rode `aox core dashboard` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core dashboard $ARGUMENTS
```

Este comando sempre roda fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core dashboard [dir] [--port 4317] [--host <host>] [--tls-cert <arquivo>] [--tls-key <arquivo>] [--open] [--no-notify]`: dashboard local, com o chat de perguntas; --open abre o navegador (pnpm run aox:open)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--port 4317`: a porta do dashboard
  - `--host <host>`: o endereço em que o dashboard escuta
  - `--tls-cert <arquivo>`: o certificado TLS (com --tls-key)
  - `--tls-key <arquivo>`: a chave TLS (com --tls-cert)
  - `--open`: abre o navegador; só abre quando o dashboard deste projeto já ocupa a porta
  - `--no-notify`: --no-notify: sem as notificações
