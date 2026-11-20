// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { renderDetailForm, type DetailErrors } from "./detail-form.ts";

afterEach(() => {
  document.body.replaceChildren();
});

const values = { title: "Comprar pão", description: "Integral", dueDate: "2026-11-05" };

function mount(errors: DetailErrors = {}, v = values) {
  const onSave = vi.fn();
  const onDelete = vi.fn();
  const form = renderDetailForm({ values: v, errors, backHref: "#/", onSave, onDelete });
  document.body.append(form);
  const byLabel = (text: string) => {
    const label = [...form.querySelectorAll("label")].find((l) => l.textContent === text)!;
    return form.querySelector(`#${label.htmlFor}`) as HTMLInputElement & HTMLTextAreaElement;
  };
  const button = (text: string) =>
    [...form.querySelectorAll("button")].find((b) => b.textContent === text) as HTMLButtonElement;
  return { form, onSave, onDelete, byLabel, button };
}

it("MVP-P3-F03#1 os campos achados pelo rótulo trazem os values e o Voltar tem o href", () => {
  const { form, byLabel } = mount();
  expect(byLabel("Título").value).toBe("Comprar pão");
  expect(byLabel("Descrição").value).toBe("Integral");
  expect(byLabel("Descrição").tagName).toBe("TEXTAREA");
  expect(byLabel("Data limite").value).toBe("2026-11-05");
  expect(byLabel("Data limite").type).toBe("date");
  expect(form.querySelector("a")?.textContent).toBe("Voltar");
  expect(form.querySelector("a")?.getAttribute("href")).toBe("#/");
});

function edit(m: ReturnType<typeof mount>) {
  m.byLabel("Título").value = "Novo";
  m.byLabel("Descrição").value = "Outra";
  m.byLabel("Data limite").value = "2026-12-01";
}

it("MVP-P3-F03#2 o botão Salvar chama onSave uma vez com os três textos e cancela o padrão", () => {
  const m = mount();
  edit(m);
  const submit = new Event("submit", { cancelable: true, bubbles: true });
  m.form.addEventListener("submit", () => {});
  m.form.dispatchEvent(submit);
  expect(submit.defaultPrevented).toBe(true);
  m.onSave.mockClear();
  m.button("Salvar").click();
  expect(m.onSave).toHaveBeenCalledTimes(1);
  expect(m.onSave).toHaveBeenCalledWith({ title: "Novo", description: "Outra", dueDate: "2026-12-01" });
  expect(m.onDelete).not.toHaveBeenCalled();
});

it("MVP-P3-F03#2 o Enter no título envia o formulário", () => {
  const m = mount();
  edit(m);
  m.form.requestSubmit();
  expect(m.onSave).toHaveBeenCalledTimes(1);
  expect(m.onSave).toHaveBeenCalledWith({ title: "Novo", description: "Outra", dueDate: "2026-12-01" });
  expect(m.onDelete).not.toHaveBeenCalled();
});

it("MVP-P3-F03#3 Excluir chama onDelete uma vez e não onSave", () => {
  const m = mount();
  expect(m.button("Excluir").type).toBe("button");
  m.button("Excluir").click();
  expect(m.onDelete).toHaveBeenCalledTimes(1);
  expect(m.onSave).not.toHaveBeenCalled();
});

it("MVP-P3-F03#4 cada erro aparece em role=alert ligado ao seu campo; sem errors, nenhum alerta", () => {
  const m = mount({ title: "Título obrigatório", dueDate: "Data inválida" });
  const alerts = [...m.form.querySelectorAll('[role="alert"]')];
  expect(alerts.map((a) => a.textContent)).toEqual(["Título obrigatório", "Data inválida"]);
  const t = m.byLabel("Título");
  const d = m.byLabel("Data limite");
  expect(t.getAttribute("aria-invalid")).toBe("true");
  expect(t.getAttribute("aria-describedby")).toBe(alerts[0]!.id);
  expect(d.getAttribute("aria-invalid")).toBe("true");
  expect(d.getAttribute("aria-describedby")).toBe(alerts[1]!.id);
  expect(m.byLabel("Descrição").hasAttribute("aria-invalid")).toBe(false);
  document.body.replaceChildren();
  const clean = mount();
  expect(clean.form.querySelector('[role="alert"]')).toBeNull();
  expect(clean.byLabel("Título").hasAttribute("aria-invalid")).toBe(false);
});

it("MVP-P3-F03#5 título com marcação aparece como texto e não cria img", () => {
  const evil = "<img src=x onerror=alert(1)>";
  const m = mount({ title: evil }, { ...values, title: evil, description: evil });
  expect(m.byLabel("Título").value).toBe(evil);
  expect(m.form.querySelector("img")).toBeNull();
  expect(m.form.querySelector('[role="alert"]')?.textContent).toBe(evil);
});
