---
description: "simula ou aplica um merge verificado na main"
---

Rode `aox core integrate` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core integrate $ARGUMENTS
```

Com `--apply`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core integrate <branch> [--apply] [--check command]`: simula ou aplica um merge verificado na main
  - `<branch>`: branch a integrar (uma branch chamada queue vira o subcomando: passe refs/heads/queue)
  - `--apply`: integra após os checks
  - `--check command`: comando shell na worktree do merge
- `aox core integrate queue`: lista eventos de integração e a trava
