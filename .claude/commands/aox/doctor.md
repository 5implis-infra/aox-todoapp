---
description: "confere a montagem; sai com 1 quando alguma linha é erro"
---

Rode `aox core doctor` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core doctor $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core doctor [dir]`: confere a montagem; sai com 1 quando alguma linha é erro
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
