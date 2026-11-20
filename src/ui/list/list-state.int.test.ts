// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, it } from "vitest";
import { createLocalStorageRepository, STORAGE_KEY } from "../../storage/local-storage-repository.ts";
import { createListState } from "./list-state.ts";

beforeEach(() => localStorage.removeItem(STORAGE_KEY));
afterEach(() => localStorage.removeItem(STORAGE_KEY));

it("MVP-P2-F01#5 dois todos adicionados e um alternado reaparecem num novo estado sobre o mesmo Storage", () => {
  let n = 0;
  const first = createListState({
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n}`,
  });
  expect(first.addTodo("Um")).toBe(true);
  expect(first.addTodo("Dois")).toBe(true);
  first.toggleDone("id-2");
  const reloaded = createListState({
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n}`,
  });
  expect(reloaded.getFilter()).toBe("all");
  expect(reloaded.getVisibleTodos()).toEqual(first.getVisibleTodos());
  expect(reloaded.getVisibleTodos().map((t) => [t.title, t.done])).toEqual([
    ["Um", false],
    ["Dois", true],
  ]);
});

it("CNT-P1-F03#2 dois todos adicionados e um alternado dão getOpenCount 1 num novo estado sobre o mesmo Storage", () => {
  let n = 0;
  const first = createListState({
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n}`,
  });
  first.addTodo("Um");
  first.addTodo("Dois");
  first.toggleDone("id-2");
  const reloaded = createListState({
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n}`,
  });
  expect(reloaded.getOpenCount()).toBe(1);
});

it("CLR-P1-F03#2 três adicionados, dois alternados e clearDone deixam só o aberto num novo estado sobre o mesmo Storage", () => {
  let n = 0;
  const first = createListState({
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n}`,
  });
  first.addTodo("Um");
  first.addTodo("Dois");
  first.addTodo("Três");
  first.toggleDone("id-1");
  first.toggleDone("id-3");
  first.clearDone();
  const reloaded = createListState({
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n}`,
  });
  expect(reloaded.getVisibleTodos().map((t) => t.title)).toEqual(["Dois"]);
  expect(reloaded.getDoneCount()).toBe(0);
});

it("OPF-P1-F02#3 três todos e o do meio alternado reaparecem abertas antes das feitas; o repositório guarda a ordem de criação", () => {
  let n = 0;
  const first = createListState({
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n}`,
  });
  first.addTodo("Um");
  first.addTodo("Dois");
  first.addTodo("Três");
  first.toggleDone("id-2");
  const reloaded = createListState({
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n}`,
  });
  expect(reloaded.getVisibleTodos().map((t) => t.title)).toEqual(["Um", "Três", "Dois"]);
  expect(createLocalStorageRepository(localStorage).load().map((t) => t.title)).toEqual(["Um", "Dois", "Três"]);
});

it("DFT-P1-F03#2 três todos adicionados e um alternado dão getDoneSummary 1 de 3 num novo estado sobre o mesmo Storage", () => {
  let n = 0;
  const first = createListState({
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n}`,
  });
  first.addTodo("Um");
  first.addTodo("Dois");
  first.addTodo("Três");
  first.toggleDone("id-2");
  const reloaded = createListState({
    repository: createLocalStorageRepository(localStorage),
    newId: () => `id-${++n}`,
  });
  expect(reloaded.getDoneSummary()).toEqual({ done: 1, total: 3 });
});
