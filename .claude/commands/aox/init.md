---
description: "grava o config com stage ready, os arquivos gerados e os phase-N.md do primeiro plano; avisa, sem recusar, quando o projeto tem código e o primeiro plano tem mais de uma fase (D57); recusa um projeto pronto sem --force"
---

Rode `aox core init` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core init $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core init [dir] [--name "Nome"] [--slug s] [--id s-3f9c] [--plan plano.md] [--phases N] [--profile node-pnpm|generic] [--plan-slug mvp] [--plan-code MVP] [--plan-name "Nome do plano"] [--no-openspec] [--frozen a,b] [--remote-owner conta] [--port 4317] [--wip 3] [--lanes 1] [--set chave=caminho]... [--config extra.json] [--force] [--dry-run]`: grava o config com stage ready, os arquivos gerados e os phase-N.md do primeiro plano; avisa, sem recusar, quando o projeto tem código e o primeiro plano tem mais de uma fase (D57); recusa um projeto pronto sem --force
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--name "Nome"`: o nome do projeto
  - `--slug s`: o slug do projeto
  - `--id s-3f9c`: o id do projeto nas tarefas (D31)
  - `--plan plano.md`: o arquivo do primeiro plano
  - `--phases N`: o número de fases, sem arquivo de plano
  - `--profile node-pnpm|generic`: o perfil da stack: node-pnpm ou generic
  - `--plan-slug mvp`: o slug do primeiro plano
  - `--plan-code MVP`: o código do primeiro plano
  - `--plan-name "Nome do plano"`: o nome do primeiro plano
  - `--no-openspec`: --no-openspec: monta sem o OpenSpec
  - `--frozen a,b`: as pastas congeladas, separadas por vírgula
  - `--remote-owner conta`: a conta dona do remoto
  - `--port 4317`: a porta do dashboard
  - `--wip 3`: o WIP do workgraph (limits.wip, um inteiro de 1 em diante)
  - `--lanes 1`: as faixas abertas ao mesmo tempo (1 a 9)
  - `--set chave=caminho`: uma chave do mapa de pastas, chave=caminho (repetível, ou separado por vírgula)
  - `--config extra.json`: um JSON mesclado ao config
  - `--force`: monta de novo um projeto pronto
  - `--dry-run`: simula, sem gravar
