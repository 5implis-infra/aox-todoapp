import type { Todo, TodoFilter } from "./todo.ts";

/** `all` devolve todos, `open` só os não feitos e `done` só os feitos, na ordem original. */
export function filterTodos(list: readonly Todo[], filter: TodoFilter): Todo[] {
  switch (filter) {
    case "open":
      return list.filter((todo) => !todo.done);
    case "done":
      return list.filter((todo) => todo.done);
    case "all":
      return [...list];
  }
}
