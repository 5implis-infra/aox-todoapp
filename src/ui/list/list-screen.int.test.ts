// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, it } from "vitest";
import { createLocalStorageRepository, STORAGE_KEY } from "../../storage/local-storage-repository.ts";
import { mountListScreen } from "./list-screen.ts";

beforeEach(() => {
  localStorage.removeItem(STORAGE_KEY);
  document.title = "";
});
afterEach(() => {
  localStorage.removeItem(STORAGE_KEY);
  document.body.replaceChildren();
});

function mount(n: { v: number }) {
  const container = document.createElement("div");
  document.body.append(container);
  const unmount = mountListScreen(container, {
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n.v}`,
    confirm: () => true,
  });
  return { container, unmount };
}

it("OTI-P1-F02#3 o título reflete as abertas e sobrevive ao recarregar sobre o mesmo Storage", () => {
  const n = { v: 0 };
  const first = mount(n);
  const input = first.container.querySelector("input[type=text]") as HTMLInputElement;
  for (const t of ["Um", "Dois"]) {
    input.value = t;
    first.container.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
  }
  (first.container.querySelectorAll("li input[type=checkbox]")[1] as HTMLInputElement).click();
  expect(document.title).toBe("Todo app (1)");
  first.unmount();
  expect(document.title).toBe("Todo app");
  mount(n);
  expect(document.title).toBe("Todo app (1)");
});

it("CLF-P1-F02#3 limpar o filtro com localStorage mostra tudo e não grava nada", () => {
  const { container } = mount({ v: 0 });
  const input = container.querySelector("input[type=text]") as HTMLInputElement;
  for (const t of ["Um", "Dois"]) {
    input.value = t;
    container.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
  }
  (container.querySelectorAll("li input[type=checkbox]")[1] as HTMLInputElement).click();
  const pick = (name: string) =>
    [...container.querySelectorAll<HTMLButtonElement>("[role=group] button")].find((b) => b.textContent === name)!.click();
  const link = () => [...container.querySelectorAll("a")].find((a) => a.textContent === "Limpar filtro");
  const texts = () => [...container.querySelectorAll("li span")].map((s) => s.textContent);
  pick("Completed");
  expect(texts()).toHaveLength(1);
  expect(link()).toBeDefined();
  const before = localStorage.getItem(STORAGE_KEY);
  link()!.click();
  expect(texts()).toHaveLength(2);
  expect(container.querySelector("[role=group] button[aria-pressed=true]")!.textContent).toBe("All");
  expect(link()).toBeUndefined();
  expect(localStorage.getItem(STORAGE_KEY)).toBe(before);
});
