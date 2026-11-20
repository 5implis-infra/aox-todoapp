// @vitest-environment happy-dom
import { expect, it, vi } from "vitest";
import { formatClearDoneConfirm, renderClearDoneButton } from "./clear-done-button.ts";

it.each([
  [1, "Excluir 1 tarefa feita?"],
  [2, "Excluir 2 tarefas feitas?"],
  [12, "Excluir 12 tarefas feitas?"],
])("CLR-P1-F02#1 formatClearDoneConfirm(%i) = %s", (n, text) => {
  expect(formatClearDoneConfirm(n)).toBe(text);
});

it("CLR-P1-F02#2 doneCount 0 gera botão desabilitado que não chama onClear", () => {
  const onClear = vi.fn();
  const el = renderClearDoneButton({ doneCount: 0, onClear });
  expect(el.tagName).toBe("BUTTON");
  expect(el.type).toBe("button");
  expect(el.textContent).toBe("Limpar feitas");
  expect(el.disabled).toBe(true);
  el.click();
  expect(onClear).not.toHaveBeenCalled();
});

it("CLR-P1-F02#3 doneCount 2 gera botão habilitado que chama onClear uma vez", () => {
  const onClear = vi.fn();
  const el = renderClearDoneButton({ doneCount: 2, onClear });
  expect(el.textContent).toBe("Limpar feitas");
  expect(el.disabled).toBe(false);
  el.click();
  expect(onClear).toHaveBeenCalledTimes(1);
});
