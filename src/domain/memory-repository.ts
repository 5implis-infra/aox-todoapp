// Implementação em memória, de referência, para os testes das fases 1 a 3.

import type { TodoRepository } from "./repository.ts";
import type { Todo } from "./todo.ts";

function copyAll(todos: readonly Todo[]): Todo[] {
  return todos.map((todo) => ({ ...todo }));
}

export function createMemoryRepository(initial: readonly Todo[] = []): TodoRepository {
  let stored: Todo[] = copyAll(initial);
  return {
    load: () => copyAll(stored),
    save: (todos) => {
      stored = copyAll(todos);
    },
  };
}
