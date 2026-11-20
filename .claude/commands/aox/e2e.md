---
description: "ferramentas de aceite ponta a ponta"
---

Rode `aox core e2e` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core e2e $ARGUMENTS
```

Com `--write`, rode fora do sandbox.

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core e2e`: ferramentas de aceite ponta a ponta
- `aox core e2e detect [dir] [--covers] [--write]`: propõe a config e2e e covers opcionais; --write grava e commita a config
  - `[dir]`: a pasta do projeto (padrão .); os comandos que precisam do config sobem até .aox/core/config.json
  - `--covers`: propõe também covers para specs sem covers
  - `--write`: grava e commita a config e2e proposta
- `aox core e2e covers`: define o spec e os arquivos cobertos por um item
- `aox core e2e covers set <ID> [--spec <spec>] [--files a,b] [--write]`: simula ou grava a lista covers, com o spec primeiro, no item
  - `<ID>`: o ID do item
  - `--spec <spec>`: caminho do spec, primeiro em covers
  - `--files a,b`: arquivos cobertos separados por vírgula
  - `--write`: grava e commita o item
- `aox core e2e impact`: inspeciona o impacto por spec
- `aox core e2e impact status [--json]`: mostra pass ou pending e execuções puladas por spec
  - `--json`: a saída em JSON
- `aox core e2e impact why <spec>`: mostra entradas, rotas, nomes de ambiente e bibliotecas alterados
  - `<spec>`: caminho do spec
- `aox core e2e find <ID>`: lista specs do Playwright com a tag do ID do item
  - `<ID>`: o ID do item
- `aox core e2e bench`: inspecionar falsos verdes registrados
- `aox core e2e bench collect [--since <date>] [--export[=file]]`: resumir capturas e exportar dados agregados anônimos
  - `--since <date>`: somente eventos desde esta data (AAAA-MM-DD)
  - `--export[=file]`: gravar o JSON agregado em um arquivo
- `aox core e2e run [--ids a,b] [--phase <key>] [--skipped] [--full]`: executa o Playwright com o reporter do kit
  - `--ids a,b`: IDs de itens separados por vírgula
  - `--phase <key>`: chave da fase
  - `--skipped`: executa specs pulados desde a última execução real
  - `--full`: executa todos os specs selecionados sem filtrar por impacto
