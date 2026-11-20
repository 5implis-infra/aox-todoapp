---
description: "coleta o uso uma vez e resume tokens, chamadas, tempo e taxa de fechamento por harness (D88)"
---

Rode `aox core usage` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core usage $ARGUMENTS
```

Este comando sempre roda fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core usage [dir] [--plan <plan>] [--since <window>] [--json]`: coleta o uso uma vez e resume tokens, chamadas, tempo e taxa de fechamento por harness (D88)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--plan <plan>`: só registros e fechamento deste plano
  - `--since <window>`: horas exibidas: 1h, 2h, 5h, 12h, 24h ou all
  - `--json`: a saída em JSON
