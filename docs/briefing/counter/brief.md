# Brief: Contador

> Registrado em 2026-10-29, a partir de uma conversa com o usuário (pedido vindo da Central). Slug: `counter`.

## Problem

Na tela de lista não se vê quantas tarefas ainda estão abertas.

## For whom

Quem usa o app de todos.

## In scope

- No cabeçalho da tela de lista, um contador de tarefas abertas, por exemplo "3 abertas".
- O contador se atualiza ao adicionar, marcar e excluir uma tarefa.
- Com zero tarefas abertas, mostra "0 abertas".

## Out of scope

- Mudança no domínio além de uma função pura de contagem, se necessária.
- Contadores de feitas ou de total.

## Criticality

Não dito. Também serve de ensaio do botão "Aprovar e fazer o merge" do cartão de aprovação da fase: o PR da fase vai para `5implis-infra/aoxw-todo-test` e o usuário faz o merge por esse botão, nunca pelo terminal.

## How the client will accept it

- Um teste de unidade da contagem.
- Um passo de aceite que adiciona tarefas, marca uma e recarrega a página, conferindo o contador.

## Decisions already made

- Uma fase só.
- Formato "<n> abertas"; com zero, "0 abertas".

## Open questions

1. Com uma tarefa aberta, "1 aberta" ou "1 abertas"?
2. O contador conta as abertas de todas as tarefas, independentemente do filtro ativo?

## References

- `docs/product/mvp.md`, tela de lista
- `docs/briefing/mvp/brief.md`
