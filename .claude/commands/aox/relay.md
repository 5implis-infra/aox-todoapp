---
description: "decide o mecânico e só acorda a Central para agir"
---

Rode `aox core relay` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core relay $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core relay [dir] [--session <id>] [--until-event] [--once] [--stall N] [--repeat N]`: decide o mecânico e só acorda a Central para agir
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--session <id>`: o id da sessão
  - `--until-event`: sai no primeiro evento que precisa da Central
  - `--once`: uma varredura só, e sai
  - `--stall N`: os minutos sem atividade que contam como parada (stall.minutes)
  - `--repeat N`: os minutos entre as repetições de um alerta (stall.repeat)
