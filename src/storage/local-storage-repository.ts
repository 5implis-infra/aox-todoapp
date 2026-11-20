// Repositório de todos sobre um Storage injetado (ADR 0002).
// Chave única `todo-app/todos`, conteúdo `{ "version": 1, "todos": [...] }`.

import type { TodoRepository } from "../domain/repository.ts";
import { isTodo, type Todo } from "../domain/todo.ts";

export const STORAGE_KEY = "todo-app/todos";
export const STORAGE_VERSION = 1;

function parseTodos(raw: string | null): Todo[] {
  if (raw === null) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (typeof parsed !== "object" || parsed === null) return [];
  const content = parsed as Record<string, unknown>;
  if (content.version !== STORAGE_VERSION || !Array.isArray(content.todos)) return [];
  return content.todos.filter(isTodo).map((t) => ({ ...t }));
}

export function createLocalStorageRepository(storage: Storage): TodoRepository {
  return {
    load: () => parseTodos(storage.getItem(STORAGE_KEY)),
    save: (todos) => {
      // O erro do setItem (cota excedida) propaga: não há try/catch aqui.
      storage.setItem(STORAGE_KEY, JSON.stringify({ version: STORAGE_VERSION, todos }));
    },
  };
}
