import type { Todo } from "./todo.ts";

/** Quantos todos da lista estão abertos (`done === false`). Pura: não muda a lista. */
export function countOpen(list: readonly Todo[]): number {
  let n = 0;
  for (const todo of list) if (!todo.done) n += 1;
  return n;
}
