// Lista de todos (ADR 0004). Sem estado nem repositório: o callback decide.
import type { Todo } from "../../domain/todo.ts";
import { hrefFor } from "../../router/routes.ts";

export interface TodoItemsOptions {
  todos: Todo[];
  onToggle: (id: string) => void;
}

export function renderTodoItems({ todos, onToggle }: TodoItemsOptions): HTMLElement {
  if (todos.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Nenhum todo.";
    return empty;
  }

  const list = document.createElement("ul");
  for (const todo of todos) {
    const item = document.createElement("li");
    if (todo.done) {
      item.classList.add("done");
      item.dataset.done = "true";
    }

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => onToggle(todo.id));

    const title = document.createElement("span");
    title.textContent = todo.title;

    label.append(checkbox, title);
    const link = document.createElement("a");
    link.href = hrefFor({ name: "detail", id: todo.id });
    link.textContent = "Abrir";
    link.setAttribute("aria-label", `Abrir ${todo.title}`);

    item.append(label, link);
    list.append(item);
  }
  return list;
}
