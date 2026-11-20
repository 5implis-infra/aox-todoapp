import type { Todo } from "./todo.ts";

/** Devolve uma lista nova só com os todos abertos (`done === false`), na mesma ordem. Não muda a recebida. */
export function clearDone(list: readonly Todo[]): Todo[] {
  return list.filter((todo) => !todo.done);
}
