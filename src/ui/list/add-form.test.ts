// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { renderAddForm, type AddResult } from "./add-form.ts";

afterEach(() => {
  document.body.replaceChildren();
});

function mount(result: AddResult | (() => AddResult)) {
  const onAdd = vi.fn((_text: string) => (typeof result === "function" ? result() : result));
  const form = renderAddForm({ onAdd });
  document.body.append(form);
  const input = form.querySelector("input") as HTMLInputElement;
  const button = form.querySelector("button") as HTMLButtonElement;
  return { form, input, button, onAdd };
}

it("MVP-P2-F02#1 traz o campo 'Novo todo' e o botão 'Adicionar'; clique chama onAdd uma vez sem navegar", () => {
  const { form, input, button, onAdd } = mount({ ok: true });
  const label = form.querySelector(`label[for="${input.id}"]`);
  expect(label?.textContent).toBe("Novo todo");
  expect(button.textContent).toBe("Adicionar");
  input.value = "Comprar pão";
  const submit = new Event("submit", { cancelable: true });
  const spy = vi.spyOn(submit, "preventDefault");
  form.dispatchEvent(submit);
  expect(spy).toHaveBeenCalled();
  expect(onAdd).toHaveBeenCalledTimes(1);
  expect(onAdd).toHaveBeenCalledWith("Comprar pão");
});

it("MVP-P2-F02#1 o clique no botão envia o formulário e o Enter no campo também", () => {
  const { form, input, button, onAdd } = mount({ ok: true });
  input.value = "A";
  button.click();
  expect(onAdd).toHaveBeenCalledTimes(1);
  expect(onAdd).toHaveBeenLastCalledWith("A");
  input.value = "B";
  input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  form.requestSubmit();
  expect(onAdd).toHaveBeenCalledTimes(2);
  expect(onAdd).toHaveBeenLastCalledWith("B");
});

it("MVP-P2-F02#2 aceito: campo vazio, com foco e sem mensagem", () => {
  const { form, input, button } = mount({ ok: true });
  input.value = "Algo";
  button.click();
  expect(input.value).toBe("");
  expect(document.activeElement).toBe(input);
  expect(form.querySelector('[role="alert"]')).toBeNull();
});

it("MVP-P2-F02#3 recusado: mantém o texto, mostra o alerta ligado ao campo; o próximo aceito remove", () => {
  let accept = false;
  const { form, input, button } = mount(() =>
    accept ? { ok: true } : { ok: false, error: "Informe um título." },
  );
  input.value = "  ";
  button.click();
  expect(input.value).toBe("  ");
  const alert = form.querySelector('[role="alert"]') as HTMLElement;
  expect(alert.textContent).toBe("Informe um título.");
  expect(input.getAttribute("aria-describedby")).toBe(alert.id);
  accept = true;
  button.click();
  expect(form.querySelector('[role="alert"]')).toBeNull();
  expect(input.hasAttribute("aria-describedby")).toBe(false);
});

it("ADH-P1-F01#1 o campo tem o placeholder 'Nova tarefa' e o valor vazio", () => {
  const { input } = mount({ ok: true });
  expect(input.placeholder).toBe("Nova tarefa");
  expect(input.getAttribute("placeholder")).toBe("Nova tarefa");
  expect(input.value).toBe("");
});

it("ADH-P1-F01#2 o rótulo ligado ao campo pelo for continua 'Novo todo'", () => {
  const { form, input } = mount({ ok: true });
  expect(form.querySelector(`label[for="${input.id}"]`)?.textContent).toBe("Novo todo");
});

it("ADH-P1-F01#3 o placeholder não vira valor: campo vazio chama onAdd com texto vazio", () => {
  const { input, button, onAdd } = mount({ ok: true });
  button.click();
  expect(onAdd).toHaveBeenCalledTimes(1);
  expect(onAdd).toHaveBeenCalledWith("");
  expect(input.value).not.toBe("Nova tarefa");
});

it("ADH-P1-F01#4 o placeholder continua depois de adição aceita e de recusada", () => {
  let accept = false;
  const { form, input, button } = mount(() =>
    accept ? { ok: true } : { ok: false, error: "Informe um título." },
  );
  input.value = "x";
  button.click();
  expect(form.querySelector('[role="alert"]')).not.toBeNull();
  expect(input.placeholder).toBe("Nova tarefa");
  accept = true;
  button.click();
  expect(input.value).toBe("");
  expect(input.placeholder).toBe("Nova tarefa");
});
