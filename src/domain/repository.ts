// Contrato do repositório (ADR 0002): síncrono e sobre a coleção inteira.

import type { Todo } from "./todo.ts";

export interface TodoRepository {
  /** Devolve uma cópia: mutá-la não altera o que está guardado. */
  load(): Todo[];
  /** Substitui a coleção inteira; guarda uma cópia do que recebe. */
  save(todos: readonly Todo[]): void;
}
