---
description: "o paralelismo que aconteceu: largura possível × real por fase, esperas, tentativas, itens do merge da main, faixas ocupadas e, com as transcrições, as execuções de aceite e a vaga (D49)"
---

Rode `aox core parallelism` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core parallelism $ARGUMENTS
```

Com `--write`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core parallelism [<plan>] [dir] [--phase N] [--json]`: o paralelismo que aconteceu: largura possível × real por fase, esperas, tentativas, itens do merge da main, faixas ocupadas e, com as transcrições, as execuções de aceite e a vaga (D49)
  - `[<plan>]`: o plano; com um só argumento, é o plano quando é um slug e não há pasta com o nome
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--phase N`: a fase: N, ou <plano>/N
  - `--json`: a saída em JSON
- `aox core parallelism registry [add|remove] [<path…>] [dir] [--write]`: os registros (D50): arquivos que muitos itens só acrescentam uma linha, que o wg next paraleliza pelo custo; sem subcomando, lista; grava e commita na main só com --write
  - `[add|remove]`: add ou remove; sem ação, lista
  - `[<path…>]`: os caminhos dos registros
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: grava e commita na main (sem ele, simula)
