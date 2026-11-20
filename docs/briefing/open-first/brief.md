# Brief: Abertas primeiro

> Registrado em 2026-10-29, a partir de uma conversa com o usuário (pedido vindo da Central). Slug: `open-first`.

## Problem

Na tela de lista, tarefas abertas e feitas aparecem misturadas, na ordem de criação.

## For whom

Quem usa o app de todos.

## In scope

- Na tela de lista, as tarefas abertas aparecem antes das feitas.
- Dentro de cada grupo, a ordem de criação se mantém.
- O filtro (todas, abertas, feitas) continua funcionando.

## Out of scope

- Mudança no modelo `Todo` (nenhum campo novo, como `createdAt`).
- Mudança no domínio além de uma função pura de ordenação.
- Ordenação escolhida pelo usuário ou arrastar para reordenar.

## Criticality

Não dito. Também serve de ensaio do botão "Aprovar e fazer o merge agora", com confirmação, do cartão de aprovação da fase: o PR da fase vai para `5implis-infra/aoxw-todo-test` e o usuário faz o merge por esse botão, nunca pelo terminal.

## How the client will accept it

- Um teste de unidade da função de ordenação.
- Um passo de aceite que cria 3 tarefas, marca a do meio como feita e recarrega a página, conferindo a ordem: primeira, terceira, segunda (feita).

## Decisions already made

- Uma fase só.
- "Ordem de criação" é a ordem do repositório: a ordenação é estável sobre a lista salva.

## Open questions

1. Desmarcar uma tarefa feita a devolve à posição de criação entre as abertas? (Pela ordem do repositório, sim.)

## References

- `docs/product/mvp.md`, tela de lista
- `docs/adr/0002-todo-model-and-repository.md`
- `docs/adr/0004-ui-screen-state-and-render.md`
