# Documento de produto: Todo app (MVP)

Projeto de teste para exercitar o ciclo do kit aoxw. Cada seção cita a fonte: o brief (`docs/briefing/mvp/brief.md`), o plano (`.aoxw/plan.md`) ou os ADRs.

## 1. Problema

Um app pequeno de gestão de "todos", sem produto grande por trás, que serve para exercitar o ciclo briefing → plano → turnos da Central. Fonte: brief, "Problem".

## 2. Para quem

Quem conduz o ensaio do aoxw. O app em si é de uso pessoal, num navegador, sem contas. Fonte: brief, "For whom".

## 3. Escopo

- **Tela de lista:** campo para adicionar um todo, a lista, marcar como feito e filtro todos / abertos / feitos.
- **Tela de detalhe/edição:** título, descrição, data limite e excluir.
- **Navegação** entre as duas telas.
- **Persistência** em `localStorage`.
- **Código em dois núcleos:** o domínio e o armazenamento (puros, testáveis) e a interface.

Fonte: brief, "In scope".

## 4. Fora de escopo

- Backend, contas e sincronização entre dispositivos.
- Framework de UI.

Fonte: brief, "Out of scope". A criticidade não foi dita: o objetivo é o ensaio do ciclo, não o produto (brief, "Criticality").

## 5. Decisões já tomadas

- **Stack:** Vite + TypeScript sem framework, pnpm, Vitest no domínio e Playwright nas duas telas; perfil `node-pnpm` (brief; ADR 0001).
- **Data limite:** formato ISO `yyyy-mm-dd` (brief; ADR 0002).
- **Exclusão:** pede confirmação com o `confirm()` nativo (brief).
- **Remoto:** `5implis-infra/aoxw-todo-test`, privado, ligado como `origin` (brief).
- **Plano:** curto, 3 fases pequenas em série (brief; plano).
- **Navegação:** a pergunta do brief está aberta; o plano recomenda roteamento por hash (`#/todo/<id>`) (plano, fase 3).

## 6. Como o cliente aceita

- Testes de unidade (Vitest) no domínio e no armazenamento.
- Testes end-to-end (Playwright) nas duas telas.

Fonte: brief, "How the client will accept it".

## 7. Jornada de ponta a ponta

1. **Adicionar:** na tela de lista, o usuário digita o título no campo e adiciona um todo; ele aparece na lista.
2. **Marcar como feito:** o usuário marca o todo como feito na lista.
3. **Filtrar:** o usuário alterna o filtro entre todos / abertos / feitos e a lista mostra só os todos do filtro.
4. **Abrir o detalhe:** o usuário abre um todo e vai para a tela de detalhe (`#/todo/<id>`).
5. **Editar:** o usuário altera título, descrição e data limite (`yyyy-mm-dd`) e salva.
6. **Voltar:** o usuário volta para a lista e vê a mudança.
7. **Excluir com confirmação:** o usuário abre o todo de novo e o exclui; o `confirm()` nativo pede a confirmação e, confirmada, o todo some da lista.
8. **Recarregar:** o usuário recarrega a página e os dados continuam lá, porque estão no `localStorage`.

Fonte: brief, "In scope"; demonstrações das fases 2 e 3 do plano.

## 8. Mapa capacidade × fase

As capacidades são as dos itens da fase 1 (kebab-case). As das telas, nas fases 2 e 3, ainda não têm itens; os nomes abaixo são propostos e o refinamento das fases pode ajustá-los.

| Capacidade | Fase 1 · Fundação e domínio | Fase 2 · Tela de lista | Fase 3 · Detalhe e navegação |
| --- | --- | --- | --- |
| `acceptance` | Harness de aceite (`check`, `accept` da fase e de todas) | Passos de aceite da lista | Passos de aceite do detalhe e da navegação |
| `app-shell` | Esqueleto Vite + TypeScript e página vazia | Monta a tela de lista em `src/main.ts` | Monta o roteador e as duas telas |
| `dev-env` | Porta de desenvolvimento por worktree (ADR 0003) | | |
| `todos` | Modelo `Todo`, contrato do repositório e domínio: criar, alternar, editar, excluir, filtrar | Usa o domínio na lista | Usa o domínio no detalhe |
| `storage` | Repositório em `localStorage` | Dados mantidos ao recarregar | |
| `ci` | CI rodando o `check` | | |
| `product` | Este documento | | |
| `todo-list` (proposta) | | Adicionar, marcar como feito, filtro todos / abertos / feitos | |
| `todo-detail` (proposta) | | | Editar título, descrição e data limite; excluir com `confirm()` |
| `navigation` (proposta) | | | Roteamento entre lista e detalhe (hash, a confirmar) |

Fonte: plano, fases 1 a 3, e itens `MVP-P1-*`.
