# Brief: Título com abertas

> Registrado em 2026-10-29, a partir de um pedido vindo da Central. Slug: `open-title`.

## Problem

Com o app numa aba de fundo, não se vê quantas tarefas ainda estão abertas.

## For whom

Quem usa o app de todos.

## In scope

- Na tela de lista, o título da página (`document.title`) mostra o número de abertas, por exemplo "Todo app (3)".
- Com zero abertas, o título é só "Todo app".
- O título se atualiza ao adicionar, marcar e excluir uma tarefa.

## Out of scope

- Mudança no domínio: reaproveita a função de contagem de abertas que já existe (`countOpen`, em `src/domain/count-open.ts`).

## Criticality

Não dito. Também serve de ensaio do bloco de merge do cartão de aprovação da fase, com as duas confirmações, no chat novo do dashboard (F34): o PR da fase vai para `5implis-infra/aoxw-todo-test` e o usuário faz o merge pelo cartão, nunca pelo terminal.

## How the client will accept it

- Um teste de unidade do formato do título (zero e N abertas).
- Um passo de aceite que cria 2 tarefas, marca 1 e recarrega a página, conferindo "Todo app (1)".

## Decisions already made

- Uma fase só.
- O título conta as abertas de todas as tarefas, independentemente do filtro ativo (decidido com o usuário).

## Open questions

Nenhuma.

## References

- `docs/product/mvp.md`, tela de lista
- `docs/briefing/counter/brief.md`
