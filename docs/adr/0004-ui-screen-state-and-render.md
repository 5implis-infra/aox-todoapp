# 0004. Interface sem framework: estado da tela e componentes de renderização

- **Status:** aceito
- **Data:** 2026-10-28
- **Fase:** mvp/2

## Contexto

O brief exclui framework de UI (ADR 0001) e pede o código em dois núcleos: o domínio e o armazenamento, puros, e a interface. A fase 2 entrega a tela de lista e a fase 3 a de detalhe, com a navegação. O ADR 0002 já fixa o fluxo `load` → função do domínio → `save`, sem estado escondido. Falta decidir como a interface se organiza sobre o DOM direto, de forma que as regras da tela sejam testáveis sem navegador e que a fase 3 siga o mesmo modelo.

## Decisão

- **Estado da tela** (`src/ui/<tela>/<tela>-state.ts`): um objeto sem DOM, criado com o `TodoRepository` e o gerador de `id` injetados, que guarda o que a tela mostra (na lista: o filtro atual e a mensagem de erro do campo), faz cada ação pelo domínio (`load` → função do domínio → `save`) e notifica os inscritos (`subscribe`, que devolve o cancelamento) depois de cada mudança. Testado em unidade com o repositório em memória de MVP-P1-S01 e, no caminho feliz, com o repositório em `localStorage` sobre o happy-dom.
- **Componentes** (`src/ui/<tela>/<parte>.ts`): funções que recebem os dados e os callbacks e devolvem um `HTMLElement`, sem estado próprio além do DOM que criam e sem acesso ao repositório. Texto do usuário entra sempre como texto (`textContent`), nunca como HTML. Os nomes acessíveis (rótulo, papel, texto do botão) são os ganchos dos testes e dos passos de aceite, sem `data-testid`.
- **Tela** (`src/ui/<tela>/<tela>-screen.ts`): monta os componentes num contêiner, liga os callbacks às ações do estado e, a cada notificação, renderiza de novo as partes que mudaram, sem recriar o formulário (o texto digitado e o foco continuam).
- **Entrada** (`src/main.ts`): só cria o repositório em `localStorage` e o gerador (`crypto.randomUUID()`) e monta a tela no `#app`. Na fase 3, o roteador troca a tela montada.

## Consequências

- As regras da tela ficam em unidade, sem navegador; os componentes, com o happy-dom do Vitest; só a jornada vai ao Playwright, nos passos de aceite.
- Renderizar de novo a lista inteira a cada mudança é simples e basta para o tamanho do app; uma lista muito grande pediria atualização por item (fora do escopo).
- Os componentes podem nascer em paralelo, cada um no seu arquivo, e a tela os compõe depois.
- A fase 3 cria `src/ui/detail/` no mesmo modelo, e o item da lista ganha o link para o detalhe em `todo-items.ts`.

## Alternativas consideradas

- **Web Components (`customElements`):** encapsulam bem, mas trazem ciclo de vida e Shadow DOM, que complicam os seletores dos passos de aceite, sem ganho num app deste tamanho.
- **Template único com `innerHTML`:** menos arquivos, mas mistura regra e DOM, abre a porta para injeção de HTML pelo título e não deixa os componentes nascerem em paralelo.
- **Estado global único do app:** a fase 2 tem uma só tela; um estado por tela é o bastante, e o roteador da fase 3 decide qual montar.
