---
description: "os hooks que o host roda"
---

Rode `aox core hook` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core hook $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core hook [<word…>]`: os hooks que o host roda
  - `[<word…>]`: qualquer palavra que o comando ignora ou responde com o uso
- `aox core hook permission`: o hook PermissionRequest do Claude Code (D60): lê o pedido do stdin, grava em .aox/core/state/permissions/ e espera a resposta do chat do dashboard; sem resposta, a caixa da sessão decide. Sai sempre com 0
- `aox core hook stop`: o hook Stop do Claude Code (D105): barra o fim de um turno de Coordenador cujo último texto pergunta ao usuário e que não rodou aox core ask, devolvendo a instrução de rodá-lo. Sai sempre com 0
