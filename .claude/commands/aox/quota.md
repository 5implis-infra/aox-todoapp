---
description: "as janelas de quota do Claude, do Codex e do agy com o ritmo (uso contra a parte decorrida da janela) e o modo de economia; as janelas do Codex são a foto do último uso; lê as fontes, fora do sandbox (D88)"
---

Rode `aox core quota` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core quota $ARGUMENTS
```

Este comando sempre roda fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core quota [dir] [--json]`: as janelas de quota do Claude, do Codex e do agy com o ritmo (uso contra a parte decorrida da janela) e o modo de economia; as janelas do Codex são a foto do último uso; lê as fontes, fora do sandbox (D88)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
