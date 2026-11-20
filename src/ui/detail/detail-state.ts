// Estado da tela de detalhe (ADR 0004 e 0005): sem DOM, sobre o repositório e o domínio (ADR 0002).
import type { TodoFieldErrors } from "../../domain/create-todo.ts";
import { deleteTodo } from "../../domain/delete-todo.ts";
import { editTodo } from "../../domain/edit-todo.ts";
import type { TodoRepository } from "../../domain/repository.ts";
import type { Todo } from "../../domain/todo.ts";

export interface DetailStateDeps {
  repository: TodoRepository;
  id: string;
}

export interface DetailForm {
  title: string;
  description: string;
  /** Texto do campo; vazio vira `null` no domínio. */
  dueDate: string;
}

export interface DetailState {
  /** O todo do `id`, ou `null` quando não existe. */
  getTodo(): Todo | null;
  /** Erros por campo da última gravação recusada; vazio no início e após uma aceita. */
  getErrors(): TodoFieldErrors;
  /** Devolve se aceitou. */
  save(form: DetailForm): boolean;
  /** Exclui o todo do `id`; com `id` inexistente, não grava. */
  remove(): void;
  /** Devolve o cancelamento da inscrição. */
  subscribe(listener: () => void): () => void;
}

export function createDetailState({ repository, id }: DetailStateDeps): DetailState {
  let errors: TodoFieldErrors = {};
  const listeners = new Set<() => void>();

  function notify(): void {
    for (const listener of [...listeners]) listener();
  }

  return {
    getTodo: () => repository.load().find((t) => t.id === id) ?? null,
    getErrors: () => errors,
    save({ title, description, dueDate }) {
      const result = editTodo(repository.load(), id, { title, description, dueDate });
      if (result.ok) {
        repository.save(result.list);
        errors = {};
      } else {
        errors = {
          ...(result.errors.title !== undefined && { title: result.errors.title }),
          ...(result.errors.dueDate !== undefined && { dueDate: result.errors.dueDate }),
        };
      }
      notify();
      return result.ok;
    },
    remove() {
      const list = repository.load();
      if (list.some((t) => t.id === id)) repository.save(deleteTodo(list, id));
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
