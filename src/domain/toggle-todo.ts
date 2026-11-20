import type { Todo } from "./todo.ts";

/** Inverte o `done` do todo do id, numa lista nova. Id inexistente devolve uma cópia igual. */
export function toggleTodo(list: readonly Todo[], id: string): Todo[] {
  return list.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo));
}
