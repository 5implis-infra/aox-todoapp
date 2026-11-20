# Brief: Limpar feitas

> Registrado em 2026-10-29, a partir de uma conversa com o usuário (pedido vindo da Central). Slug: `clear-done`.

## Problem

Na tela de lista, as tarefas feitas só saem uma a uma.

## For whom

Quem usa o app de todos.

## In scope

- Na tela de lista, um botão "Limpar feitas" que exclui de uma vez as tarefas marcadas como feitas.
- Antes de excluir, o `confirm()` nativo do navegador: "Excluir N tarefas feitas?".
- O botão fica desabilitado quando não há tarefas feitas.

## Out of scope

- Mudança no domínio além de uma função pura que remove as tarefas feitas.
- Desfazer a exclusão.

## Criticality

Não dito. Também serve de ensaio do botão "Aprovar e fazer o merge" do cartão de aprovação da fase: o PR da fase vai para `5implis-infra/aoxw-todo-test` e o usuário faz o merge por esse botão, nunca pelo terminal.

## How the client will accept it

- Um teste de unidade da função que remove as feitas.
- Um passo de aceite que adiciona 3 tarefas, marca 2, limpa e recarrega a página, conferindo que só a aberta ficou.

## Decisions already made

- Uma fase só.
- Exclui todas as feitas, independentemente do filtro ativo; o N do confirm conta todas as feitas.

## Open questions

1. Com uma tarefa feita, "Excluir 1 tarefa feita?" ou "Excluir 1 tarefas feitas?"

## References

- `docs/product/mvp.md`, tela de lista
- `docs/briefing/mvp/brief.md`
