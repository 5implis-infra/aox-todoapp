// Formulário de edição do todo (ADR 0004/0005). Sem estado próprio nem repositório: os callbacks decidem.
export interface DetailValues {
  title: string;
  description: string;
  dueDate: string;
}

export interface DetailErrors {
  title?: string;
  dueDate?: string;
}

export interface DetailFormOptions {
  values: DetailValues;
  errors: DetailErrors;
  backHref: string;
  onSave: (values: DetailValues) => void;
  onDelete: () => void;
}

export function renderDetailForm({ values, errors, backHref, onSave, onDelete }: DetailFormOptions): HTMLFormElement {
  const form = document.createElement("form");
  form.noValidate = true;

  function field(
    id: string,
    text: string,
    control: HTMLInputElement | HTMLTextAreaElement,
    value: string,
    error?: string,
  ): HTMLElement {
    const wrap = document.createElement("div");
    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = text;
    control.id = id;
    control.value = value;
    wrap.append(label, control);
    if (error) {
      const p = document.createElement("p");
      p.id = `${id}-error`;
      p.setAttribute("role", "alert");
      p.textContent = error;
      control.setAttribute("aria-invalid", "true");
      control.setAttribute("aria-describedby", p.id);
      wrap.append(p);
    }
    return wrap;
  }

  const title = document.createElement("input");
  title.type = "text";
  title.name = "title";
  title.autocomplete = "off";

  const description = document.createElement("textarea");
  description.name = "description";

  const dueDate = document.createElement("input");
  dueDate.type = "date";
  dueDate.name = "dueDate";

  const save = document.createElement("button");
  save.type = "submit";
  save.textContent = "Salvar";

  const del = document.createElement("button");
  del.type = "button";
  del.textContent = "Excluir";
  del.addEventListener("click", () => onDelete());

  const back = document.createElement("a");
  back.href = backHref;
  back.textContent = "Voltar";

  form.append(
    field("detail-title", "Título", title, values.title, errors.title),
    field("detail-description", "Descrição", description, values.description),
    field("detail-due-date", "Data limite", dueDate, values.dueDate, errors.dueDate),
    save,
    del,
    back,
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    onSave({ title: title.value, description: description.value, dueDate: dueDate.value });
  });

  return form;
}
