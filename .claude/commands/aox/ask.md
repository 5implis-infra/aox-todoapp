---
description: "marca a pergunta no transcript"
---

Rode `aox core ask` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core ask $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core ask [dir] [--session <id>] [--kind pergunta|validar] [--subject "…"] [--phase N] [--turn T] [--questions <json>|-] [--legacy-format]`: marca a pergunta no transcript
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--session <id>`: o id da sessão
  - `--kind pergunta|validar`: pergunta ou validar
  - `--subject "…"`: o assunto
  - `--phase N`: a fase: N, ou <plano>/N
  - `--turn T`: o número do turno
  - `--questions <json>|-`: as perguntas em JSON, num arquivo ou - (o stdin)
  - `--legacy-format`: aceita perguntas sem as seções estruturadas (tarefa, situação, impacto, muda e impacto da opção, por quê)
