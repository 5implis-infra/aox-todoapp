---
description: "regenera contrato, prompts e blocos a partir do config, e lista o que falta no harness sem gravá-lo (D85); --sync-phases regrava os phase-N.md ainda planned e não abertos"
---

Rode `aox core render` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core render $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core render [dir] [--sync-phases] [--dry-run]`: regenera contrato, prompts e blocos a partir do config, e lista o que falta no harness sem gravá-lo (D85); --sync-phases regrava os phase-N.md ainda planned e não abertos
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--sync-phases`: regrava os phase-N.md ainda planned e não abertos
  - `--dry-run`: simula, sem gravar
