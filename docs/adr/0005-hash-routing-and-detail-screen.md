# 0005. Navegação por hash e tela de detalhe

- **Status:** aceito
- **Data:** 2026-10-29
- **Fase:** mvp/3

## Contexto

A fase 3 entrega a tela de detalhe/edição (título, descrição, data limite e excluir) e a navegação entre ela e a lista. O brief deixa aberta a forma da navegação (hash ou History API) e decide o `confirm()` nativo antes de excluir. O app é só cliente, servido pelo Vite no dev e no aceite (ADR 0003), sem framework (ADR 0001), com cada tela no modelo estado + componentes + tela do ADR 0004. A `mountListScreen` já devolve a desmontagem.

## Decisão

- **Rotas por hash** (`src/router/routes.ts`): `#/` (ou hash vazio) é a lista e `#/todo/<id>` o detalhe, com o `id` em `encodeURIComponent`. `parseRoute(hash)` e `hrefFor(route)` são funções puras; qualquer hash desconhecido ou malformado vira a lista, sem exceção. Os links (o "Abrir" de cada item da lista, o "Voltar" do detalhe) usam `hrefFor`, nunca o texto da rota montado à mão.
- **Roteador** (`src/router/router.ts`): `startRouter(container, deps)` monta no `#app` a tela da rota atual e, a cada `hashchange`, desmonta a tela atual antes de montar a nova; uma tela por vez. `location` e o alvo do evento vêm injetados, para o teste no happy-dom. O `src/main.ts` só cria o repositório e o gerador e inicia o roteador.
- **Tela de detalhe** (`src/ui/detail/`): no modelo do ADR 0004, estado (`detail-state.ts`, `editTodo` e `deleteTodo` do domínio, `load` → domínio → `save`), formulário (`detail-form.ts`) e tela (`detail-screen.ts`). A tela recebe `confirm(message): boolean` e `navigate(href)` injetados: no app, o `window.confirm` e a troca do `location.hash`; nos testes, dublês.
- **Fluxo:** "Salvar" grava e volta para a lista; recusado, mostra os erros do domínio por campo e mantém o que foi digitado. "Voltar" volta sem gravar. "Excluir" pede `confirm("Excluir \"<título>\"?")`; confirmado, exclui e volta para a lista. Um `id` inexistente mostra "Tarefa não encontrada." com o "Voltar".

## Consequências

- Funciona sem configuração de servidor no Vite (dev e preview) e no Playwright, e o recarregar no detalhe abre o mesmo todo.
- O botão voltar do navegador funciona sem código extra: cada troca de hash entra no histórico.
- As URLs têm `#`; sem SEO nem links compartilháveis bonitos, o que não importa para um app pessoal sem backend.
- O `confirm()` nativo bloqueia a página e não tem estilo; nos passos de aceite ele é respondido pelo evento `dialog` do Playwright.
- O `src/router/` passa a ser base das duas telas e da entrada (core, a confirmar no ponto de contato).

## Alternativas consideradas

- **History API (`/todo/<id>`):** URLs sem `#`, mas exige o fallback de SPA em cada servidor que sirva o app e a interceptação dos cliques nos links para o `pushState`.
- **Estado em memória, sem URL:** mais simples, mas o recarregar perde a tela atual e o voltar do navegador sai do app.
- **Diálogo próprio (`<dialog>`) para excluir:** estilizável, mas o brief já decidiu o `confirm()` nativo e o diálogo próprio pede foco, teclado e mais testes.
