---
description: "cheque de Coordenador concorrente, para o turno; com faixas, toma o lease da faixa"
---

Rode `aox core gate` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core gate $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core gate [dir] [--task <tarefa>]`: cheque de Coordenador concorrente, para o turno; com faixas, toma o lease da faixa
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--task <tarefa>`: a tarefa agendada desta sessão
