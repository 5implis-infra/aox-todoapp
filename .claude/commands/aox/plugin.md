---
description: "gerencia plugins"
---

Rode `aox core plugin` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core plugin $ARGUMENTS
```

Com `--apply`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core plugin [<word…>]`: gerencia plugins
  - `[<word…>]`: qualquer palavra que o comando ignora ou responde com o uso
- `aox core plugin list`: lista plugins instalados e disponíveis
- `aox core plugin install <name> [--apply]`: instala um plugin
  - `<name>`: nome do plugin
  - `--apply`: aplica a mudança fora do sandbox
- `aox core plugin update <name> [--apply]`: atualiza um plugin
  - `<name>`: nome do plugin
  - `--apply`: aplica a mudança fora do sandbox
- `aox core plugin remove <name> [--apply]`: remove um plugin e mantém seus dados
  - `<name>`: nome do plugin
  - `--apply`: aplica a mudança fora do sandbox
