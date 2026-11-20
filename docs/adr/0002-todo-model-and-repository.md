# 0002. Modelo `Todo`, domínio puro e contrato do repositório

- **Status:** aceito
- **Data:** 2026-10-28
- **Fase:** mvp/1

## Contexto

As fases 2 (lista) e 3 (detalhe e navegação) usam o mesmo modelo e a mesma persistência. O brief pede o código em dois núcleos: o domínio e o armazenamento, puros e testáveis, e a interface. A data limite é ISO `yyyy-mm-dd`, o valor do `<input type="date">`.

## Decisão

- **Modelo** (`src/domain/todo.ts`): `Todo { id: string; title: string; description: string; dueDate: string | null; done: boolean }`. `dueDate` é `null` ou uma data de calendário real no formato `yyyy-mm-dd`, validada sem `Date` nem fuso. O tipo do filtro é `TodoFilter = 'all' | 'open' | 'done'`.
- **Domínio puro** (`src/domain/`): funções sem I/O sobre a lista, que devolvem uma lista nova e nunca mutam a recebida: criar, editar, alternar feito, excluir e filtrar. O `id` vem de fora (a UI gera com `crypto.randomUUID()`), para os testes serem determinísticos. Criar e editar validam a entrada e devolvem um resultado com os erros por campo, sem lançar exceção.
- **Contrato do repositório** (`src/domain/repository.ts`): síncrono e sobre a coleção inteira, `load(): Todo[]` e `save(todos: readonly Todo[]): void`. `load` devolve uma cópia. Uma suíte de contrato compartilhada (`src/domain/repository.contract.ts`) prova qualquer implementação.
- **Armazenamento** (`src/storage/`): implementação sobre um `Storage` injetado (o `localStorage` no app), numa chave única `todo-app/todos`, com o conteúdo `{ "version": 1, "todos": [...] }`. Conteúdo ausente, JSON inválido ou versão desconhecida carregam lista vazia; entradas inválidas são descartadas. Erro de gravação (cota) propaga.

## Consequências

- A UI das fases 2 e 3 faz sempre `load` → função do domínio → `save`, sem estado escondido.
- O repositório síncrono combina com o `localStorage`; um backend futuro pediria outro contrato (fora do escopo).
- A versão no conteúdo permite migrar o formato depois sem perder os dados.
- Com JSON corrompido, o próximo `save` sobrescreve o conteúdo ilegível: aceito no MVP.

## Alternativas consideradas

- **Repositório por entidade** (`get`, `put`, `remove`): mais métodos para o mesmo resultado com `localStorage`.
- **Contrato assíncrono:** prepara um backend que o brief exclui.
- **`Date` para a data limite:** traz o fuso para uma data sem hora.
