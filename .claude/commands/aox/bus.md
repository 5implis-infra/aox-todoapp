---
description: "varre eventos dos módulos da suíte e entrega assinaturas"
---

Rode `aox core bus` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core bus $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core bus`: varre eventos dos módulos da suíte e entrega assinaturas
- `aox core bus sweep [dir]`: varre eventos dos módulos da suíte e entrega assinaturas
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
