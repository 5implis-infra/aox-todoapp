---
description: "coloca o kit em .aox/core/kit (trocando o que houver) e mostra o próximo passo pelo stage: o prompt da Preparação, a Preparação a continuar ou o render; roda a última release, ou a versão pedida (D43)"
---

Rode `aox core install` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core install $ARGUMENTS
```

Este comando sempre roda fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core install [dir] [--version X.Y.Z] [--tag <ref>] [--harness <id>] [--yes] [--no-interactive] [--force] [--plugins <list|none>]`: coloca o kit em .aox/core/kit (trocando o que houver) e mostra o próximo passo pelo stage: o prompt da Preparação, a Preparação a continuar ou o render; roda a última release, ou a versão pedida (D43)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--version X.Y.Z`: a versão a rodar, X.Y.Z (uma tag do repositório)
  - `--tag <ref>`: a tag ou a branch a rodar
  - `--harness <id>`: o harness a escrever (claude); sem ela, pergunta no modo interativo, ou claude
  - `--yes`: instala sem pedir confirmação
  - `--no-interactive`: sem perguntas, mesmo num terminal (o padrão fora de um TTY ou com CI)
  - `--force`: sobrescreve (e remove) os arquivos do harness editados no projeto
  - `--plugins <list|none>`: plugins a instalar (none ou nomes separados por vírgula)
