---
description: "os arquivos do harness (agentes, skills e comandos) que faltam ou divergem do manifesto; --write grava e commita, fora do sandbox (D85)"
---

Rode `aox core harness` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core harness $ARGUMENTS
```

Com `--write`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core harness [dir] [--write] [--force]`: os arquivos do harness (agentes, skills e comandos) que faltam ou divergem do manifesto; --write grava e commita, fora do sandbox (D85)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: grava e commita os arquivos do harness, fora do sandbox
  - `--force`: com --write, sobrescreve (e remove) os arquivos do harness editados no projeto
