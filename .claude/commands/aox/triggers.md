---
description: "os gatilhos do projeto: ações que rodam quando a main é atualizada (list, add, edit, remove, enable, disable, status, run)"
---

Rode `aox core triggers` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core triggers $ARGUMENTS
```

Com `--write`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core triggers [dir] [--json]`: os gatilhos do projeto: ações que rodam quando a main é atualizada (list, add, edit, remove, enable, disable, status, run)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
- `aox core triggers list [dir] [--json]`: lista os gatilhos com o evento, se está ativo, o último SHA da main e o status
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
- `aox core triggers add [dir] [--on main-updated|phase-integrated] [--run <command>]... [--restart <name>]... [--timeout SECONDS] [--cwd <path>] [--id <id>] [--write]`: adiciona um gatilho à config (simula sem --write)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--on main-updated|phase-integrated`: o evento: main-updated ou phase-integrated
  - `--run <command>`: um comando para o shell, rodado no checkout principal; repita a flag para uma sequência
  - `--restart <name>`: o nome de um processo do `aox core dev` a reiniciar quando todos os comandos passarem; repetível
  - `--timeout SECONDS`: segundos que cada comando pode rodar (padrão 300)
  - `--cwd <path>`: a pasta, relativa ao checkout principal, onde os comandos rodam (padrão .)
  - `--id <id>`: o id do gatilho (um slug); com edit, o novo id
  - `--write`: grava a config e faz o commit na main (sem ele, simula), fora do sandbox
- `aox core triggers edit <id> [dir] [--on main-updated|phase-integrated] [--run <command>]... [--restart <name>]... [--timeout SECONDS] [--cwd <path>] [--id <id>] [--write]`: muda um gatilho da config (simula sem --write)
  - `<id>`: o id do gatilho
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--on main-updated|phase-integrated`: o evento: main-updated ou phase-integrated
  - `--run <command>`: um comando para o shell, rodado no checkout principal; repita a flag para uma sequência
  - `--restart <name>`: o nome de um processo do `aox core dev` a reiniciar quando todos os comandos passarem; repetível
  - `--timeout SECONDS`: segundos que cada comando pode rodar (padrão 300)
  - `--cwd <path>`: a pasta, relativa ao checkout principal, onde os comandos rodam (padrão .)
  - `--id <id>`: o id do gatilho (um slug); com edit, o novo id
  - `--write`: grava a config e faz o commit na main (sem ele, simula), fora do sandbox
- `aox core triggers remove <id> [dir] [--write]`: remove um gatilho da config (simula sem --write)
  - `<id>`: o id do gatilho
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: grava a config e faz o commit na main (sem ele, simula), fora do sandbox
- `aox core triggers enable <id> [dir] [--write]`: ativa um gatilho (simula sem --write)
  - `<id>`: o id do gatilho
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: grava a config e faz o commit na main (sem ele, simula), fora do sandbox
- `aox core triggers disable <id> [dir] [--write]`: desativa um gatilho: ele deixa de disparar (simula sem --write)
  - `<id>`: o id do gatilho
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: grava a config e faz o commit na main (sem ele, simula), fora do sandbox
- `aox core triggers status [<id>] [dir] [--json]`: o detalhe de um gatilho, ou de todos: o último SHA da main, o status, a hora, o log, o reinício pedido
  - `[<id>]`: o id do gatilho
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
- `aox core triggers run [<id>] [dir] [--retry]`: confere os gatilhos com o SHA da main agora e roda os que estão devidos; --retry repete os que falharam
  - `[<id>]`: o id do gatilho
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--retry`: repete os gatilhos que falharam no SHA atual da main
