// Criar todo (ADR 0002). Função pura: não muta a lista recebida e não lança exceção.
import { isIsoDate, type Todo } from "./todo.ts";

export interface TodoInput {
  title: string;
  description?: string;
  /** Texto do formulário; vazio vira `null`. */
  dueDate?: string;
}

export interface TodoPatch {
  title?: string;
  description?: string;
  dueDate?: string;
}

export type TodoFieldErrors = { title?: string; dueDate?: string };

export const TITLE_REQUIRED_MESSAGE = "Informe um título.";
export const DUE_DATE_INVALID_MESSAGE = "Informe uma data limite válida no formato aaaa-mm-dd.";

export type CreateTodoResult =
  | { ok: true; list: Todo[]; todo: Todo }
  | { ok: false; errors: TodoFieldErrors };

/** Título sem espaços nas pontas, ou o erro; vazio ou só espaços é recusado. */
export function validateTitle(title: string): { value: string } | { error: string } {
  const value = typeof title === "string" ? title.trim() : "";
  return value === "" ? { error: TITLE_REQUIRED_MESSAGE } : { value };
}

/** Data limite: texto vazio vira `null`; senão precisa ser ISO válida. */
export function validateDueDate(dueDate: string): { value: string | null } | { error: string } {
  if (typeof dueDate !== "string") return { error: DUE_DATE_INVALID_MESSAGE };
  const value = dueDate.trim();
  if (value === "") return { value: null };
  return isIsoDate(value) ? { value } : { error: DUE_DATE_INVALID_MESSAGE };
}

export function createTodo(list: readonly Todo[], input: TodoInput, id: string): CreateTodoResult {
  const errors: TodoFieldErrors = {};
  const title = validateTitle(input.title);
  const dueDate = validateDueDate(input.dueDate ?? "");
  if ("error" in title) errors.title = title.error;
  if ("error" in dueDate) errors.dueDate = dueDate.error;
  if ("error" in title || "error" in dueDate) return { ok: false, errors };
  const todo: Todo = {
    id,
    title: title.value,
    description: input.description ?? "",
    dueDate: dueDate.value,
    done: false,
  };
  return { ok: true, list: [...list, todo], todo };
}
