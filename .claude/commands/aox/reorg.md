---
description: "confere (ou aplica, com --apply) o manifesto .aox/core/reorg.md"
---

Rode `aox core reorg` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core reorg $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core reorg [dir] [--apply]`: confere (ou aplica, com --apply) o manifesto .aox/core/reorg.md
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--apply`: aplica (sem ele, simula)
