---
description: "com --session, o vigia do Coordenador: espera a resposta do chat a esta sessão, imprime e sai (Bash em segundo plano, D37); sem --session, a caixa de entrada do chat, para o Monitor antigo da Central"
---

Rode `aox core inbox` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core inbox $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core inbox [dir] [--once] [--session <id>]`: com --session, o vigia do Coordenador: espera a resposta do chat a esta sessão, imprime e sai (Bash em segundo plano, D37); sem --session, a caixa de entrada do chat, para o Monitor antigo da Central
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--once`: uma leitura só, e sai
  - `--session <id>`: o id da sessão
