import type { Todo } from "./todo.ts";

/** Remove o todo do id, numa lista nova e na mesma ordem. Id inexistente devolve uma cópia igual. */
export function deleteTodo(list: readonly Todo[], id: string): Todo[] {
  return list.filter((todo) => todo.id !== id);
}
