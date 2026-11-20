// Barra de filtro todos / abertos / feitos (ADR 0004). Sem estado: o callback decide.
import type { TodoFilter } from "../../domain/todo.ts";

export interface FilterBarOptions {
  current: TodoFilter;
  onFilter: (filter: TodoFilter) => void;
}

const OPTIONS: ReadonlyArray<{ value: TodoFilter; label: string }> = [
  { value: "all", label: "Todos" },
  { value: "open", label: "Abertos" },
  { value: "done", label: "Feitos" },
];

export function renderFilterBar({ current, onFilter }: FilterBarOptions): HTMLDivElement {
  const group = document.createElement("div");
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", "Filtro");

  for (const { value, label } of OPTIONS) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-pressed", String(value === current));
    button.addEventListener("click", () => onFilter(value));
    group.append(button);
  }

  return group;
}
