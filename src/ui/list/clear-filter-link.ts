import type { TodoFilter } from "../../domain/todo.ts";
import { hrefFor } from "../../router/routes.ts";

export function hasActiveFilter(filter: TodoFilter): boolean {
  return filter !== "all";
}

export function renderClearFilterLink({
  filter,
  onClear,
}: {
  filter: TodoFilter;
  onClear: () => void;
}): HTMLAnchorElement | null {
  if (!hasActiveFilter(filter)) return null;
  const link = document.createElement("a");
  link.href = hrefFor({ name: "list" });
  link.textContent = "Limpar filtro";
  link.addEventListener("click", (event) => {
    event.preventDefault();
    onClear();
  });
  return link;
}
