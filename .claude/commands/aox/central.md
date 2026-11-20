---
description: "a Central do projeto: viva ou livre (lease, D30)"
---

Rode `aox core central` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core central $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core central [dir]`: a Central do projeto: viva ou livre (lease, D30)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
- `aox core central status [dir]`: a Central do projeto: viva ou livre (lease, D30)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
- `aox core central claim [dir] [--session <id>] [--force]`: assume a Central; o id precisa ser o de uma sessão do Desktop
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--session <id>`: o id da sessão
  - `--force`: troca um lease vivo
- `aox core central release [dir] [--session <id>] [--force]`: devolve a Central
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--session <id>`: o id da sessão
  - `--force`: troca um lease vivo
