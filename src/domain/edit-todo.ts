// Editar todo (ADR 0002). Função pura: não muta a lista recebida e não lança exceção.
import {
  validateDueDate,
  validateTitle,
  type TodoFieldErrors,
  type TodoPatch,
} from "./create-todo.ts";
import type { Todo } from "./todo.ts";

export const NOT_FOUND_MESSAGE = "Tarefa não encontrada.";

export type EditTodoResult =
  | { ok: true; list: Todo[]; todo: Todo }
  | { ok: false; errors: TodoFieldErrors & { notFound?: string } };

export function editTodo(list: readonly Todo[], id: string, patch: TodoPatch): EditTodoResult {
  const index = list.findIndex((t) => t.id === id);
  if (index === -1) return { ok: false, errors: { notFound: NOT_FOUND_MESSAGE } };
  const current = list[index]!;
  const errors: TodoFieldErrors = {};
  let title = current.title;
  let dueDate = current.dueDate;
  if (patch.title !== undefined) {
    const r = validateTitle(patch.title);
    if ("error" in r) errors.title = r.error;
    else title = r.value;
  }
  if (patch.dueDate !== undefined) {
    const r = validateDueDate(patch.dueDate);
    if ("error" in r) errors.dueDate = r.error;
    else dueDate = r.value;
  }
  if (errors.title !== undefined || errors.dueDate !== undefined) return { ok: false, errors };
  const todo: Todo = {
    id: current.id,
    title,
    description: patch.description ?? current.description,
    dueDate,
    done: current.done,
  };
  const next = list.slice();
  next[index] = todo;
  return { ok: true, list: next, todo };
}
