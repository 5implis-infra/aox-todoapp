---
description: "mostra o mapa de pastas e conta o código do projeto (D57); com --write, grava no config; recusa mudar o mapa de um projeto pronto sem --force"
---

Rode `aox core layout` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core layout $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core layout [dir] [--set chave=caminho]... [--name "Nome"] [--slug s] [--write] [--force]`: mostra o mapa de pastas e conta o código do projeto (D57); com --write, grava no config; recusa mudar o mapa de um projeto pronto sem --force
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--set chave=caminho`: uma chave do mapa de pastas, chave=caminho (repetível, ou separado por vírgula)
  - `--name "Nome"`: o nome do projeto
  - `--slug s`: o slug do projeto
  - `--write`: grava (sem ele, simula)
  - `--force`: muda o mapa de um projeto pronto
