---
description: "entrega um arquivo ao usuário pelo chat do dashboard"
---

Rode `aox core share` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core share $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core share [dir] [--file <arquivo>]`: entrega um arquivo ao usuário pelo chat do dashboard
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--file <arquivo>`: o arquivo a entregar
