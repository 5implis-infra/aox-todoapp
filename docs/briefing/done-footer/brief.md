# Brief: Rodapé de feitas

> Registrado em 2026-10-29, a partir de um pedido vindo da Central. Slug: `done-footer`.

## Problem

Na tela de lista não se vê quantas tarefas já foram feitas em relação ao total.

## For whom

Quem usa o app de todos.

## In scope

- Na tela de lista, um texto de rodapé "N feitas de M", por exemplo "2 feitas de 5".
- O rodapé se atualiza ao adicionar, marcar e excluir uma tarefa.
- Com zero tarefas, o rodapé some.

## Out of scope

- Mudança no domínio além de uma função pura de contagem.

## Criticality

Não dito. Também serve de ensaio do bloco de merge do cartão de aprovação da fase (F35): o PR da fase vai para `5implis-infra/aoxw-todo-test` e o usuário faz o merge pelo cartão, nunca pelo terminal.

## How the client will accept it

- Um teste de unidade da contagem.
- Um passo de aceite que cria 3 tarefas, marca 1 e recarrega a página, conferindo "1 feitas de 3".

## Decisions already made

- Uma fase só.
- O rodapé conta todas as tarefas, independentemente do filtro ativo (decidido com o usuário).

## Open questions

1. Com uma feita, "1 feitas de 3" ou "1 feita de 3"?

## References

- `docs/product/mvp.md`, tela de lista
- `docs/briefing/counter/brief.md`
