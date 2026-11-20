---
description: "mostra, valida, importa, elege ou altera a distribuição de trabalho"
---

Rode `aox core distribution` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core distribution $ARGUMENTS
```

Este comando sempre roda fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core distribution [dir] [--json]`: mostra, valida, importa, elege ou altera a distribuição de trabalho
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
- `aox core distribution import [dir] [--json] [--apply] [--expect <expect>] [--file <file>]`: importa a distribuição do arquivo de método local
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--apply`: grava e commita
  - `--expect <expect>`: versão esperada
  - `--file <file>`: arquivo
- `aox core distribution fill [dir] [--json] [--apply] [--expect <expect>] [--suggest] [--prefer <prefer>]... [--text <text>] [--keep]`: Propor preenchimento da matriz por IA
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--apply`: grava e commita
  - `--expect <expect>`: versão esperada
  - `--suggest`: Sugerir preferências
  - `--prefer <prefer>`: Preferência
  - `--text <text>`: Instrução livre
  - `--keep`: Manter células alteradas
- `aox core distribution roles [dir] [--json]`: mostra os modelos eleitos para papéis fixos
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
- `aox core distribution adopt [dir] [--json] [--apply]`: adota a distribuição de trabalho neste projeto
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--apply`: grava e commita
- `aox core distribution show [dir] [--json]`: mostra a distribuição resolvida
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
- `aox core distribution check [dir] [--json]`: valida a distribuição
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
- `aox core distribution pick [dir] [--json] [--item <item>] [--specialty <specialty>] [--complexity N] [--reviewer] [--writer <writer>] [--writer-model <writer-model>] [--role <role>] [--plan-level N] [--attempt N] [--exclude <exclude>]... [--quota <quota>] [--record] [--replay <replay>]`: elege um harness e modelo
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--item <item>`: item
  - `--specialty <specialty>`: especialidade
  - `--complexity N`: complexidade
  - `--reviewer`: revisor
  - `--writer <writer>`: autor
  - `--writer-model <writer-model>`: modelo do autor
  - `--role <role>`: papel
  - `--plan-level N`: nível do plano
  - `--attempt N`: tentativa
  - `--exclude <exclude>`: excluir opção
  - `--quota <quota>`: foto da quota
  - `--record`: registrar eleição
  - `--replay <replay>`: reproduzir eleição
- `aox core distribution classify [dir] [--json] [--apply] [--expect <expect>] [--item <item>] [--roles] [--prepare] [--submit <submit>] [--by <by>] [--force]`: prepara ou registra classificação de item e papéis
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--apply`: grava e commita
  - `--expect <expect>`: versão esperada
  - `--item <item>`: item
  - `--roles`: papéis
  - `--prepare`: prepara entrada para o classificador
  - `--submit <submit>`: arquivo de resposta ou - para stdin
  - `--by <by>`: identidade do classificador
  - `--force`: substitui classificação existente do item
- `aox core distribution set [dir] [--json] [--apply] [--expect <expect>] [--file <file>]`: substitui o arquivo de distribuição
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--apply`: grava e commita
  - `--expect <expect>`: versão esperada
  - `--file <file>`: arquivo
- `aox core distribution mode <id> [dir] [--json] [--apply] [--expect <expect>]`: define o modo de quota
  - `<id>`: identificador
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--apply`: grava e commita
  - `--expect <expect>`: versão esperada
- `aox core distribution strategy <id> [dir] [--json] [--apply] [--expect <expect>] [--specialty <specialty>]`: define uma estratégia
  - `<id>`: identificador
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--apply`: grava e commita
  - `--expect <expect>`: versão esperada
  - `--specialty <specialty>`: especialidade
- `aox core distribution limit <mode> <harness> <window> <pct> [dir] [--json] [--apply] [--expect <expect>]`: define um limite de quota
  - `<mode>`: modo
  - `<harness>`: harness
  - `<window>`: janela
  - `<pct>`: percentual
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--apply`: grava e commita
  - `--expect <expect>`: versão esperada
- `aox core distribution role <id> [dir] [--json] [--apply] [--expect <expect>] [--specialty <specialty>] [--level N]`: define um requisito de papel
  - `<id>`: identificador
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--apply`: grava e commita
  - `--expect <expect>`: versão esperada
  - `--specialty <specialty>`: especialidade
  - `--level N`: nível
- `aox core distribution harness <id> <field> <value> [dir] [--json] [--apply] [--expect <expect>]`: altera um campo de harness
  - `<id>`: identificador
  - `<field>`: campo
  - `<value>`: valor
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--json`: a saída em JSON
  - `--apply`: grava e commita
  - `--expect <expect>`: versão esperada
