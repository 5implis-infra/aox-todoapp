---
description: "os harnesses externos para onde o Coordenador pode rotear trabalho: ligado ou desligado, de onde veio a escolha, prontidão e o companion; `route on|off <codex|agy>` grava a escolha (D88)"
---

Rode `aox core route` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core route $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core route [on|off] [codex|agy] [dir] [--json]`: os harnesses externos para onde o Coordenador pode rotear trabalho: ligado ou desligado, de onde veio a escolha, prontidão e o companion; `route on|off <codex|agy>` grava a escolha (D88)
  - `[on|off]`: on ou off; sem ação, lista
  - `[codex|agy]`: o harness a ligar ou desligar: codex ou agy
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
