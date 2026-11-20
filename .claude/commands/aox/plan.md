---
description: "os planos: estado, fases entregues e abertas (também aox core plan list)"
---

Rode `aox core plan` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core plan $ARGUMENTS
```

Com `--write`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core plan [dir]`: os planos: estado, fases entregues e abertas (também aox core plan list)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
- `aox core plan list [dir]`: os planos: estado, fases entregues e abertas
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
- `aox core plan add <slug> [dir] [--name "Nome"] [--code C] [--file plano.md] [--phases N] [--status planned|active] [--write]`: registra um plano novo (simula; --write grava e commita na main); com o id da sessão no ambiente, um plano por sessão (D45)
  - `<slug>`: o slug do plano
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--name "Nome"`: o nome do plano
  - `--code C`: o código do plano (o prefixo dos itens)
  - `--file plano.md`: o arquivo do plano
  - `--phases N`: o número de fases, sem arquivo de plano
  - `--status planned|active`: planned ou active
  - `--write`: grava e commita na main (sem ele, simula)
- `aox core plan amend <slug> [dir] [--file plano.md] [--write]`: muda um plano registrado, depois de editado o arquivo dele: só as fases que não abriram e fases novas no fim (simula; --write regrava os phase-N.md dessas fases e commita na main)
  - `<slug>`: o slug do plano
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--file plano.md`: o arquivo do plano
  - `--write`: grava e commita na main (sem ele, simula)
- `aox core plan activate <slug> [dir] [--write]`: liga as fases do plano no relay (simula; --write grava e commita na main)
  - `<slug>`: o slug do plano
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: grava e commita na main (sem ele, simula)
- `aox core plan pause <slug> [dir] [--write]`: pausa as fases do plano no relay (simula; --write grava e commita na main)
  - `<slug>`: o slug do plano
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: grava e commita na main (sem ele, simula)
- `aox core plan graph <slug> [dir] [--json]`: o grafo de fases do plano: níveis, largura, caminho crítico, a sobreposição das Áreas e o teto de faixas (lanes_cap, D51)
  - `<slug>`: o slug do plano
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
