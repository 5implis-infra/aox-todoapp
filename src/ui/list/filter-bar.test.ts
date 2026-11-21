// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import type { TodoFilter } from "../../domain/todo.ts";
import { renderFilterBar } from "./filter-bar.ts";

afterEach(() => {
  document.body.replaceChildren();
});

function mount(current: TodoFilter) {
  const onFilter = vi.fn((_filter: TodoFilter) => {});
  const group = renderFilterBar({ current, onFilter });
  document.body.append(group);
  const buttons = [...group.querySelectorAll("button")];
  return { group, buttons, onFilter };
}

it("MVP-P2-F04#1 grupo 'Filtro' com All, Active e Completed, nessa ordem", () => {
  const { group, buttons } = mount("all");
  expect(group.getAttribute("role")).toBe("group");
  expect(group.getAttribute("aria-label")).toBe("Filtro");
  expect(buttons.map((b) => b.textContent)).toEqual(["All", "Active", "Completed"]);
});

it.each([
  ["all", ["true", "false", "false"]],
  ["open", ["false", "true", "false"]],
  ["done", ["false", "false", "true"]],
] as const)("MVP-P2-F04#1 current=%s marca só o botão correspondente", (current, expected) => {
  const { buttons } = mount(current);
  expect(buttons.map((b) => b.getAttribute("aria-pressed"))).toEqual([...expected]);
});

it("MVP-P2-F04#2 cada clique chama onFilter uma vez com all, open e done", () => {
  const { buttons, onFilter } = mount("all");
  const [todos, abertos, feitos] = buttons as [HTMLButtonElement, HTMLButtonElement, HTMLButtonElement];
  todos.click();
  expect(onFilter).toHaveBeenCalledTimes(1);
  expect(onFilter).toHaveBeenLastCalledWith("all");
  abertos.click();
  expect(onFilter).toHaveBeenCalledTimes(2);
  expect(onFilter).toHaveBeenLastCalledWith("open");
  feitos.click();
  expect(onFilter).toHaveBeenCalledTimes(3);
  expect(onFilter).toHaveBeenLastCalledWith("done");
});
