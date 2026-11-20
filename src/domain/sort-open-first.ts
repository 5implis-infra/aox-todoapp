import { filterTodos } from "./filter-todos.ts";
import type { Todo } from "./todo.ts";

/** Abertas antes das feitas, mantendo a ordem recebida em cada grupo (estável). Devolve lista nova. */
export function sortOpenFirst(list: readonly Todo[]): Todo[] {
  return [...filterTodos(list, "open"), ...filterTodos(list, "done")];
}
