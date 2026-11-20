---
description: "mostra (ou aplica, com --apply) a troca do kit, as migrações da fila e o render, com os commits; roda a última release, ou a versão pedida (D43). Com a Central viva (D53), aplica quando não há turno vivo; com turno vivo, sai com 75. O --force passa por cima do turno vivo, da Central e do major. --rollback desfaz um update a partir do backup (com commits, --yes); com commits depois do update, recusa e sai com 1, e o --revert reverte só os commits do update, mantendo os posteriores"
---

Rode `aox core update` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core update $ARGUMENTS
```

Este comando sempre roda fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core update [dir] [--apply] [--force] [--version X.Y.Z] [--tag <ref>] [--rollback <backup>] [--revert] [--yes]`: mostra (ou aplica, com --apply) a troca do kit, as migrações da fila e o render, com os commits; roda a última release, ou a versão pedida (D43). Com a Central viva (D53), aplica quando não há turno vivo; com turno vivo, sai com 75. O --force passa por cima do turno vivo, da Central e do major. --rollback desfaz um update a partir do backup (com commits, --yes); com commits depois do update, recusa e sai com 1, e o --revert reverte só os commits do update, mantendo os posteriores
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--apply`: aplica: backup, troca do kit, fila de migrações, render, wg check, doctor e commits
  - `--force`: passa por cima do turno vivo, da Central e da regra do major (D53)
  - `--version X.Y.Z`: a versão a rodar, X.Y.Z (uma tag do repositório)
  - `--tag <ref>`: a tag ou a branch a rodar
  - `--rollback <backup>`: desfaz um update a partir do backup .aox/core/state/update-…
  - `--revert`: com --rollback, reverte só os commits do update na branch principal (git revert) e mantém os commits feitos depois dele
  - `--yes`: com --rollback, roda os passos do git reset
- `aox core update approve <version> [dir] [--skip]`: grava o sim do usuário ao update (.aox/core/state/update-approved.json): o relay segura os turnos e manda o update na janela; --skip grava o "agora não" (update-skipped.json). A versão precisa ser a última do release.json, ou a que o gh ou o git ls-remote confirmam; sem confirmar, recusa
  - `<version>`: a versão aprovada, X.Y.Z
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--skip`: grava o "agora não" (update-skipped.json): o relay não repete a versão
- `aox core update status [dir]`: a versão instalada, a última vista pelo vigia, a aprovação, a pausa, o update em curso e as fases que seguram o major
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
- `aox core update watch [dir] [--once]`: o vigia de releases (D53): em laço, sem o modelo, consulta a última release a cada update.check_hours e grava .aox/core/state/release.json, que o relay lê; um por projeto (o segundo sai com 0). Roda fora do sandbox, onde o gh e o git ls-remote têm rede e token
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--once`: uma consulta só, e sai
- `aox core update check [dir]`: uma consulta agora, gravada no release.json; sai com 1 quando a consulta falha
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
- `aox core update tasks [dir] [--skip]`: a espera das tarefas depois da troca do kit (D83): o relay segura a abertura de turnos enquanto houver tarefas agendadas a criar ou atualizar; --skip grava que o usuário recusou atualizá-las, e o relay volta a abrir turnos
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--skip`: grava a recusa do usuário em atualizar as tarefas agendadas
