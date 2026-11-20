// @vitest-environment happy-dom
// Lado consumidor do contrato TodoRepository (MVP-P1-S01).
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createMemoryRepository } from "../../domain/memory-repository.ts";
import type { TodoRepository } from "../../domain/repository.ts";
import type { Todo } from "../../domain/todo.ts";
import { createLocalStorageRepository, STORAGE_KEY, STORAGE_VERSION } from "../../storage/local-storage-repository.ts";
import { createListState } from "./list-state.ts";

beforeEach(() => localStorage.removeItem(STORAGE_KEY));
afterEach(() => localStorage.removeItem(STORAGE_KEY));

const T = (id: string, done: boolean): Todo => ({ id, title: id.toUpperCase(), description: "", dueDate: null, done });
const scenario = [T("a", false), T("b", true), T("c", false), T("d", true)];

const impls: Array<[string, () => TodoRepository]> = [
  ["memória", () => createMemoryRepository()],
  ["localStorage", () => createLocalStorageRepository(localStorage)],
];

describe.each(impls)("CLR-P1-F03#3 clearDone sobre o repositório de %s", (_name, make) => {
  it("CLR-P1-F03#3 o cenário A, B, C, D deixa [A, C] e getDoneCount 0", () => {
    const repository = make();
    repository.save(scenario);
    const state = createListState({ repository, newId: () => "x" });
    expect(state.getDoneCount()).toBe(2);
    state.clearDone();
    expect(repository.load().map((t) => t.id)).toEqual(["a", "c"]);
    expect(state.getDoneCount()).toBe(0);
  });
});

it("CLR-P1-F03#3 com entrada inválida guardada, getDoneCount é 1 e só o aberto válido fica, relido por um repositório novo", () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      version: STORAGE_VERSION,
      todos: [T("a", false), T("b", true), { ...T("z", false), done: "sim" }],
    }),
  );
  const state = createListState({ repository: createLocalStorageRepository(localStorage), newId: () => "x" });
  expect(state.getDoneCount()).toBe(1);
  expect(() => state.clearDone()).not.toThrow();
  expect(createLocalStorageRepository(localStorage).load()).toEqual([T("a", false)]);
});
