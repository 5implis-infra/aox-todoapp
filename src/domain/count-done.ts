import type { Todo } from "./todo.ts";

/** Quantos todos da lista estão feitos (`done === true`) e quantos são ao todo. Pura: não muda a lista. */
export function countDone(list: readonly Todo[]): { done: number; total: number } {
  let done = 0;
  for (const todo of list) if (todo.done) done += 1;
  return { done, total: list.length };
}
