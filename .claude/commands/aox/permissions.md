---
description: "as regras de permissão que faltam em .claude/settings.local.json, e o hook dos pedidos de permissão (D60); --write mescla, sem tirar nada (com o aval do usuário, D42)"
---

Rode `aox core permissions` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core permissions $ARGUMENTS
```

Com `--write`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core permissions [dir] [--write]`: as regras de permissão que faltam em .claude/settings.local.json, e o hook dos pedidos de permissão (D60); --write mescla, sem tirar nada (com o aval do usuário, D42)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: mescla as regras e o hook no arquivo, sem tirar nada, fora do sandbox
