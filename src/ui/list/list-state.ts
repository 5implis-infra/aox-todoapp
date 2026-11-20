// Estado da tela de lista (ADR 0004): sem DOM, sobre o repositório e o domínio (ADR 0002).
import { clearDone } from "../../domain/clear-done.ts";
import { countDone } from "../../domain/count-done.ts";
import { countOpen } from "../../domain/count-open.ts";
import { createTodo } from "../../domain/create-todo.ts";
import { filterTodos } from "../../domain/filter-todos.ts";
import type { TodoRepository } from "../../domain/repository.ts";
import { sortOpenFirst } from "../../domain/sort-open-first.ts";
import type { Todo, TodoFilter } from "../../domain/todo.ts";
import { toggleTodo } from "../../domain/toggle-todo.ts";

export interface ListStateDeps {
  repository: TodoRepository;
  /** Gerador de `id` (no app, `crypto.randomUUID()`). */
  newId: () => string;
}

export interface ListState {
  /** A lista visível: `sortOpenFirst(filterTodos(load, filter))`; abertas antes das feitas, só na exibição (nada é gravado). */
  getVisibleTodos(): Todo[];
  getFilter(): TodoFilter;
  /** Quantos todos estão abertos, sobre todos, independentemente do filtro. */
  getOpenCount(): number;
  /** Quantos todos estão feitos, sobre todos, independentemente do filtro. */
  getDoneCount(): number;
  /** Feitas e total, sobre todos os todos, independentemente do filtro. */
  getDoneSummary(): { done: number; total: number };
  /** Mensagem de erro do título, ou `null` quando não há. */
  getTitleError(): string | null;
  /** Devolve se aceitou (o formulário limpa o campo quando aceita). */
  addTodo(title: string): boolean;
  toggleDone(id: string): void;
  setFilter(filter: TodoFilter): void;
  /** Exclui todas as feitas (o filtro não muda) e notifica. */
  clearDone(): void;
  /** Devolve o cancelamento da inscrição. */
  subscribe(listener: () => void): () => void;
}

export function createListState({ repository, newId }: ListStateDeps): ListState {
  let filter: TodoFilter = "all";
  let titleError: string | null = null;
  const listeners = new Set<() => void>();

  function notify(): void {
    for (const listener of [...listeners]) listener();
  }

  return {
    getVisibleTodos: () => sortOpenFirst(filterTodos(repository.load(), filter)),
    getFilter: () => filter,
    getOpenCount: () => countOpen(repository.load()),
    getDoneCount: () => filterTodos(repository.load(), "done").length,
    getDoneSummary: () => countDone(repository.load()),
    getTitleError: () => titleError,
    addTodo(title) {
      const result = createTodo(repository.load(), { title }, newId());
      if (result.ok) {
        repository.save(result.list);
        titleError = null;
      } else {
        titleError = result.errors.title ?? null;
      }
      notify();
      return result.ok;
    },
    toggleDone(id) {
      repository.save(toggleTodo(repository.load(), id));
      notify();
    },
    clearDone() {
      repository.save(clearDone(repository.load()));
      notify();
    },
    setFilter(next) {
      filter = next;
      notify();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
