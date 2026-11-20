---
description: "o id do projeto e a porta do dashboard; --new troca o id e --port [N] move a porta (simula; --apply grava e renderiza)"
---

Rode `aox core id` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core id $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core id [dir] [--new[=id]] [--port[=port]] [--apply]`: o id do projeto e a porta do dashboard; --new troca o id e --port [N] move a porta (simula; --apply grava e renderiza)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--new[=id]`: troca o id: pelo dado (--new=id ou --new id) ou por um novo
  - `--port[=port]`: move a porta do dashboard: para N (1024–65535) ou para a próxima candidata livre
  - `--apply`: aplica (sem ele, simula)
