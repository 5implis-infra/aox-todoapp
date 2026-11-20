---
description: "Gerencia pastas de tarefas"
---

Rode `aox core task` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core task $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core task [--tasks dir]`: Gerencia pastas de tarefas
  - `--tasks dir`: Raiz da árvore de tarefas
- `aox core task list [--tasks dir] [--json]`: Lista tarefas
  - `--tasks dir`: Raiz da árvore de tarefas
  - `--json`: Saída JSON
- `aox core task show <id> [--tasks dir] [--json]`: Mostra uma tarefa
  - `<id>`: ID da tarefa
  - `--tasks dir`: Raiz da árvore de tarefas
  - `--json`: Saída JSON
- `aox core task add <slug> <title> [--tasks dir] [--apply] [--id <id>]`: Cria uma tarefa
  - `<slug>`: Slug da pasta
  - `<title>`: Título da tarefa
  - `--tasks dir`: Raiz da árvore de tarefas
  - `--apply`: Grava alterações
  - `--id <id>`: ID explícito de tarefa
- `aox core task number <scope> [--tasks dir] [--json] [--reserve] [--reconcile] [--count N]`: Consultar o próximo número de tarefa
  - `<scope>`: T, prefixo de fase/tipo ou ID da tarefa-pai
  - `--tasks dir`: Raiz da árvore de tarefas
  - `--json`: Saída JSON
  - `--reserve`: Reservar o número devolvido
  - `--reconcile`: Reconciliar este escopo com worktrees e branches locais
  - `--count N`: Consultar ou reservar N números consecutivos atomicamente
- `aox core task set <id> <assignment…> [--tasks dir] [--apply]`: Altera campos da tarefa
  - `<id>`: ID da tarefa
  - `<assignment…>`: campo chave=valor
  - `--tasks dir`: Raiz da árvore de tarefas
  - `--apply`: Grava alterações
- `aox core task move <id> <status> [--tasks dir] [--apply]`: Altera o estado da tarefa
  - `<id>`: ID da tarefa
  - `<status>`: Estado da tarefa
  - `--tasks dir`: Raiz da árvore de tarefas
  - `--apply`: Grava alterações
- `aox core task tag`: Gerencia tags
- `aox core task tag add <id> <tag> [--tasks dir] [--apply]`: Adiciona uma tag
  - `<id>`: ID da tarefa
  - `<tag>`: Tag
  - `--tasks dir`: Raiz da árvore de tarefas
  - `--apply`: Grava alterações
- `aox core task tag rm <id> <tag> [--tasks dir] [--apply]`: Remove uma tag
  - `<id>`: ID da tarefa
  - `<tag>`: Tag
  - `--tasks dir`: Raiz da árvore de tarefas
  - `--apply`: Grava alterações
