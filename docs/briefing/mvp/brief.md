# Brief: Todo app

> Registrado em 2026-10-28, a partir da conversa com a sessão coordenadora do ensaio do aoxw 6.0.1, pelo usuário. Slug: `mvp`.

## Problem

Projeto de teste para exercitar o ciclo do kit aoxw (briefing → plano → turnos da Central): um app pequeno de gestão de "todos", sem produto grande por trás.

## For whom

Quem conduz o ensaio do aoxw; o app em si é de uso pessoal, num navegador, sem contas.

## In scope

- **Tela de lista:** campo para adicionar um todo, a lista, marcar como feito e filtro todos / abertos / feitos.
- **Tela de detalhe/edição:** título, descrição, data limite e excluir.
- **Navegação** entre as duas telas.
- **Persistência** em `localStorage`.
- **Código em dois núcleos:** o domínio e o armazenamento (puros, testáveis) e a interface.

## Out of scope

- Backend, contas e sincronização entre dispositivos.
- Framework de UI.

## Criticality

Não dito. O objetivo é o ensaio do ciclo, não o produto.

## How the client will accept it

- Testes de unidade (Vitest) no domínio e no armazenamento.
- Testes end-to-end (Playwright) nas duas telas.

## Decisions already made

- **Stack:** Vite + TypeScript sem framework, pnpm, Vitest no domínio e Playwright nas duas telas. Perfil `node-pnpm`.
- **Data limite:** formato ISO `yyyy-mm-dd`.
- **Exclusão:** pede confirmação com o `confirm()` nativo.
- **Remoto:** `5implis-infra/aoxw-todo-test`, privado, já ligado como `origin`.
- **Plano:** curto, 3 fases pequenas em série.

## Open questions

- Formato da navegação: roteamento por hash (recomendado) ou History API?

## References

- Nenhum arquivo além desta conversa.
