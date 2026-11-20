---
description: "os briefings (as pastas de layout.briefing), com o plano de cada um"
---

Rode `aox core brief` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core brief $ARGUMENTS
```

Com `--write`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core brief [dir]`: os briefings (as pastas de layout.briefing), com o plano de cada um
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
- `aox core brief commit <slug> [dir] [--write] [--allow-secrets]`: commita os arquivos novos da pasta do brief, só acrescentando (simula; --write commita na branch atual)
  - `<slug>`: o slug da pasta do brief
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: commita na branch atual (sem ele, simula)
  - `--allow-secrets`: commita mesmo com um segredo aparente (o falso positivo, conferido)
