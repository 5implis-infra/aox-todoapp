---
description: "log dos turnos no terminal"
---

Rode `aox core watch` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core watch $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core watch [dir] [--since 6] [--interval 10]`: log dos turnos no terminal
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--since 6`: as horas de log a mostrar (padrão 6)
  - `--interval 10`: os segundos entre as leituras (padrão 10)
