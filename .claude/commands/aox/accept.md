---
description: "a validação de aceite: nível, core, comandos e o que falta dizer (também aox core accept status)"
---

Rode `aox core accept` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core accept $ARGUMENTS
```

Com `--write`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core accept [dir]`: a validação de aceite: nível, core, comandos e o que falta dizer (também aox core accept status)
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
- `aox core accept status [dir]`: a validação de aceite: nível, core, comandos, passos entregues, as validações de antes da 5.0.0, as suítes e2e de antes do AOX, o estado de aceite e o que falta dizer
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
- `aox core accept core add|remove [dir] [--paths a,b] [--write]`: as pastas que são a base do sistema (D34): add ou remove, com --paths (simula; --write grava e commita na main)
  - `add|remove`: add ou remove
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--paths a,b`: os caminhos, separados por vírgula
  - `--write`: grava e commita na main (sem ele, simula)
- `aox core accept level minimal|balanced|strict [dir] [--write]`: quanto roda no Executor e no fim do turno (simula; --write grava e commita na main)
  - `minimal|balanced|strict`: minimal, balanced ou strict
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--write`: grava e commita na main (sem ele, simula)
- `aox core accept covers <ID> [dir] [--paths a,b] [--write]`: por onde passa a validação de um item (a demo de antes da 5.0.0); só arquivos (simula; --write grava e commita na main)
  - `<ID>`: o ID do item
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--paths a,b`: os caminhos, separados por vírgula
  - `--write`: grava e commita na main (sem ele, simula)
- `aox core accept inputs add|remove [dir] [--paths a,b] [--write]`: entradas comuns da chave do estado de aceite (D39): add ou remove, com --paths (simula; --write grava e commita na main)
  - `add|remove`: add ou remove
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--paths a,b`: os caminhos, separados por vírgula
  - `--write`: grava e commita na main (sem ele, simula)
- `aox core accept legacy [add|remove|none] [<name>] [dir] [--paths a,b] [--write]`: as suítes e2e de antes do AOX (D58): sem ação, a linha das suítes; add registra uma suíte, ou soma arquivos ao covers dela (só arquivos: recusa pasta e glob); remove tira a suíte (com --paths, só esses caminhos); none registra que não há suítes de antes (a lista vazia). Sem --write, simula; com ele, grava e commita na main
  - `[add|remove|none]`: add, remove ou none; sem ação, só a linha das suítes
  - `[<name>]`: o nome de aceite da fase, ou o de uma suíte registrada
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--paths a,b`: os caminhos, separados por vírgula
  - `--write`: grava e commita na main (sem ele, simula)
- `aox core accept state`: o estado de aceite (D39, D58): check e update
- `aox core accept state check <name>`: a fase (ou a suíte de antes) já passou neste estado? pass <chave> | pending <chave> (D39, D58); sai com 0
  - `<name>`: o nome de aceite da fase, ou o de uma suíte registrada
- `aox core accept state why <name> [--id <ID>]`: explica por que uma fase, passo ou suíte está pendente
  - `<name>`: o nome de aceite da fase, ou o de uma suíte registrada
  - `--id <ID>`: ID do passo na fase
- `aox core accept state update <name> [--key <chave>] [--ms <n>]`: grava que a fase (ou a suíte) passou com a chave dada (o all.ts, depois de cada uma)
  - `<name>`: o nome de aceite da fase, ou o de uma suíte registrada
  - `--key <chave>`: a chave do estado que passou
  - `--ms <n>`: duração em milissegundos (inteiro maior ou igual a zero)
