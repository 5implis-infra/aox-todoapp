// Tela de lista (ADR 0004): compõe estado, formulário, barra de filtro e lista.
import type { TodoRepository } from "../../domain/repository.ts";
import { renderClearFilterLink } from "./clear-filter-link.ts";
import { renderAddForm } from "./add-form.ts";
import { formatClearDoneConfirm, renderClearDoneButton } from "./clear-done-button.ts";
import { renderDoneFooter } from "./done-footer.ts";
import { renderFilterBar } from "./filter-bar.ts";
import { createListState } from "./list-state.ts";
import { renderOpenCounter } from "./open-counter.ts";
import { APP_TITLE, formatPageTitle } from "./page-title.ts";
import { renderTodoItems } from "./todo-items.ts";

export interface ListScreenDeps {
  repository: TodoRepository;
  /** Gerador de `id` (no app, `crypto.randomUUID()`). */
  newId: () => string;
  /** Confirmação do usuário (no app, `window.confirm`). */
  confirm: (message: string) => boolean;
}

/** Monta a tela no contêiner e devolve a desmontagem. */
export function mountListScreen(container: HTMLElement, { repository, newId, confirm }: ListScreenDeps): () => void {
  const state = createListState({ repository, newId });

  const heading = document.createElement("h1");
  heading.textContent = "Todo app";

  let counter = renderOpenCounter({ count: state.getOpenCount() });
  const header = document.createElement("header");
  header.append(heading, counter);

  const form = renderAddForm({
    onAdd: (title) => {
      if (state.addTodo(title)) return { ok: true };
      return { ok: false, error: state.getTitleError() ?? "Informe um título." };
    },
  });

  const dynamic = document.createElement("div");
  dynamic.className = "list-dynamic";

  function renderDynamic(): void {
    const next = renderOpenCounter({ count: state.getOpenCount() });
    counter.replaceWith(next);
    counter = next;
    document.title = formatPageTitle(state.getOpenCount());
    const footer = renderDoneFooter(state.getDoneSummary());
    const clearFilter = renderClearFilterLink({ filter: state.getFilter(), onClear: () => state.setFilter("all") });
    dynamic.replaceChildren(
      renderFilterBar({ current: state.getFilter(), onFilter: (f) => state.setFilter(f) }),
      ...(clearFilter ? [clearFilter] : []),
      renderTodoItems({ todos: state.getVisibleTodos(), onToggle: (id) => state.toggleDone(id) }),
      renderClearDoneButton({
        doneCount: state.getDoneCount(),
        onClear: () => {
          if (confirm(formatClearDoneConfirm(state.getDoneCount()))) state.clearDone();
        },
      }),
      ...(footer ? [footer] : []),
    );
  }

  const cancel = state.subscribe(renderDynamic);
  renderDynamic();
  container.replaceChildren(header, form, dynamic);

  return () => {
    cancel();
    document.title = APP_TITLE;
    container.replaceChildren();
  };
}
