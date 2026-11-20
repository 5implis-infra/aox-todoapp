---
description: "roda um comando numa vaga de aceite (accept) ou com os workers da máquina (env)"
---

Rode `aox core slot` do kit com os argumentos do usuário, a partir da raiz do projeto:

```sh
node .aox/core/kit/bin/aox.mjs core slot $ARGUMENTS
```

Mostre ao usuário o que o comando imprimiu; se ele falhar, mostre a mensagem e pare.

## Uso

- `aox core slot`: roda um comando numa vaga de aceite (accept) ou com os workers da máquina (env)
- `aox core slot accept -- <command…> [--force]`: roda a validação de aceite numa vaga (limits.accept_parallel, comum às faixas), com AOX_TEST_WORKERS e AOX_TEST_WORKERS_E2E (núcleos físicos ÷ vagas e a carga; AOX_TEST_WORKERS e AOX_TEST_WORKERS_E2E também definidos até a 7.4.0); sai com o código dele; o que já passou no mesmo estado não roda de novo (D39); fila FIFO com teto de espera (parallelism.slot_wait_max_s, saída 75) e teto de execução opcional (parallelism.slot_run_max_s, saída 124)
  - `<command…>`: o comando, depois do --, com as opções dele
  - `--force`: roda mesmo o que já passou no mesmo estado (antes do --)
- `aox core slot env -- <command…>`: roda o check com AOX_TEST_WORKERS e AOX_TEST_WORKERS_E2E pela máquina (AOX_TEST_WORKERS e AOX_TEST_WORKERS_E2E também definidos até a 7.4.0), sem fila nem vaga
  - `<command…>`: o comando, depois do --, com as opções dele
