---
description: "os itens com pasta ou glob no touches ou no covers (5.19.0), na main e em cada faixa aberta; --write troca o touches dos itens done pelos arquivos do merge e commita"
---

Rode `aox core touches` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core touches $ARGUMENTS
```

Com `--write`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core touches [dir] [--write] [--force]`: os itens com pasta ou glob no touches ou no covers (5.19.0), na main e em cada faixa aberta; --write troca o touches dos itens done pelos arquivos do merge e commita
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: grava e commita (sem ele, simula), fora do sandbox
  - `--force`: segue mesmo com a main fora de git.main ou um turno vivo ou à espera do usuário
- `aox core touches set <ID> [dir] [--touches a,b] [--covers a,b|none] [--write] [--force]`: grava os arquivos de um item, na main ou na faixa dele, e commita lá (simula sem --write)
  - `<ID>`: o ID do item
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--touches a,b`: os arquivos do touches, separados por vírgula
  - `--covers a,b|none`: os arquivos do covers, separados por vírgula, ou none
  - `--write`: grava e commita (sem ele, simula), fora do sandbox
  - `--force`: segue mesmo com a main fora de git.main ou um turno vivo ou à espera do usuário
