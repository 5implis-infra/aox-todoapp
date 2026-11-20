---
description: "a limpeza do fim do turno (D59): as worktrees dos itens done já integrados e sem mudanças (sem --force), o git worktree prune e a pasta temporária da faixa (o `tmp` da linha `NAMES` da faixa, em `.aox/core/state/tmp/`); sem --phase, as de todas as faixas sem turno vivo. Simula; --apply limpa, fora do sandbox"
---

Rode `aox core clean` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core clean $ARGUMENTS
```

Com `--apply`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core clean [dir] [--phase N] [--apply]`: a limpeza do fim do turno (D59): as worktrees dos itens done já integrados e sem mudanças (sem --force), o git worktree prune e a pasta temporária da faixa (o `tmp` da linha `NAMES` da faixa, em `.aox/core/state/tmp/`); sem --phase, as de todas as faixas sem turno vivo. Simula; --apply limpa, fora do sandbox
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--phase N`: a fase: N, ou <plano>/N
  - `--apply`: limpa (sem ele, simula), fora do sandbox e num Bash só
