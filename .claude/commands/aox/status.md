---
description: "o estado do projeto: planos, faixas, sessões, saúde, aberturas, Central, tarefas, aceite, update e chat; --json imprime o objeto inteiro"
---

Rode `aox core status` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core status $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core status [dir] [--json] [--until-change] [--since <cursor>]`: o estado do projeto: planos, faixas, sessões, saúde, aberturas, Central, tarefas, aceite, update e chat; --json imprime o objeto inteiro
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--until-change`: espera a próxima mudança e imprime
  - `--since <cursor>`: os eventos a partir deste cursor
