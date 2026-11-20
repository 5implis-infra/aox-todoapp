---
description: "simula ou grava um evento do core; --json lê o log de eventos"
---

Rode `aox core log` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core log $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core log [<type>] [<id>] [dir] [--write] [--data JSON] [--since ISO-UTC] [--json]`: simula ou grava um evento do core; --json lê o log de eventos
  - `[<type>]`: tipo do evento do core
  - `[<id>]`: ID estável do evento
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: grava o evento (sem ela, simula)
  - `--data JSON`: objeto JSON com dados do evento
  - `--since ISO-UTC`: lê eventos desde esta hora UTC
  - `--json`: mostra os eventos como JSON
