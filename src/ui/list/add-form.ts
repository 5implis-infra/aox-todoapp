// Formulário de adicionar todo (ADR 0004). Sem estado nem repositório: o callback decide.
export type AddResult = { ok: true } | { ok: false; error: string };

export interface AddFormOptions {
  onAdd: (text: string) => AddResult;
}

export function renderAddForm({ onAdd }: AddFormOptions): HTMLFormElement {
  const form = document.createElement("form");
  form.noValidate = true;

  const label = document.createElement("label");
  label.htmlFor = "add-todo-title";
  label.textContent = "Novo todo";

  const input = document.createElement("input");
  input.type = "text";
  input.id = "add-todo-title";
  input.name = "title";
  input.autocomplete = "off";
  input.placeholder = "Nova tarefa";

  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Adicionar";

  const error = document.createElement("p");
  error.id = "add-todo-error";
  error.setAttribute("role", "alert");
  error.hidden = true;

  form.append(label, input, button);

  function clearError(): void {
    error.remove();
    error.textContent = "";
    input.removeAttribute("aria-describedby");
    input.removeAttribute("aria-invalid");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = onAdd(input.value);
    if (result.ok) {
      input.value = "";
      clearError();
      input.focus();
    } else {
      error.textContent = result.error;
      error.hidden = false;
      form.append(error);
      input.setAttribute("aria-describedby", error.id);
      input.setAttribute("aria-invalid", "true");
    }
  });

  return form;
}
