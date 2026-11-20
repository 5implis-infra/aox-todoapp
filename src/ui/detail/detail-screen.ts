// Tela de detalhe (ADR 0004 e 0005): compõe estado e formulário de edição.
import { NOT_FOUND_MESSAGE } from "../../domain/edit-todo.ts";
import type { TodoRepository } from "../../domain/repository.ts";
import { hrefFor } from "../../router/routes.ts";
import { renderDetailForm, type DetailValues } from "./detail-form.ts";
import { createDetailState } from "./detail-state.ts";

export interface DetailScreenDeps {
  repository: TodoRepository;
  id: string;
  /** Confirmação do usuário (no app, `window.confirm`). */
  confirm: (message: string) => boolean;
  /** Troca de tela (no app, a troca do `location.hash`). */
  navigate: (href: string) => void;
}

/** Monta a tela no contêiner e devolve a desmontagem. */
export function mountDetailScreen(
  container: HTMLElement,
  { repository, id, confirm, navigate }: DetailScreenDeps,
): () => void {
  const state = createDetailState({ repository, id });
  const listHref = hrefFor({ name: "list" });
  /** Textos digitados numa gravação recusada, para não se perderem. */
  let typed: DetailValues | null = null;

  const heading = document.createElement("h1");
  heading.textContent = "Editar todo";

  const dynamic = document.createElement("div");
  dynamic.className = "detail-dynamic";

  function render(): void {
    const todo = state.getTodo();
    if (todo === null) {
      const message = document.createElement("p");
      message.textContent = NOT_FOUND_MESSAGE;
      const back = document.createElement("a");
      back.href = listHref;
      back.textContent = "Voltar";
      dynamic.replaceChildren(message, back);
      return;
    }
    dynamic.replaceChildren(
      renderDetailForm({
        values: typed ?? {
          title: todo.title,
          description: todo.description,
          dueDate: todo.dueDate ?? "",
        },
        errors: state.getErrors(),
        backHref: listHref,
        onSave: (values) => {
          typed = values;
          if (state.save(values)) navigate(listHref);
        },
        onDelete: () => {
          if (!confirm(`Excluir "${todo.title}"?`)) return;
          state.remove();
          navigate(listHref);
        },
      }),
    );
  }

  const cancel = state.subscribe(render);
  render();
  container.replaceChildren(heading, dynamic);

  return () => {
    cancel();
    container.replaceChildren();
  };
}
