// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, it } from "vitest";
import type { Todo } from "../domain/todo.ts";
import { createLocalStorageRepository, STORAGE_KEY } from "./local-storage-repository.ts";

beforeEach(() => localStorage.removeItem(STORAGE_KEY));
afterEach(() => localStorage.removeItem(STORAGE_KEY));

it("MVP-P1-F05#2 o dado sobrevive a um novo repositório sobre o mesmo localStorage, na mesma ordem", () => {
  const todos: Todo[] = [
    { id: "c", title: "C", description: "d", dueDate: "2026-10-28", done: true },
    { id: "a", title: "A", description: "", dueDate: null, done: false },
    { id: "b", title: "B", description: "", dueDate: null, done: false },
  ];
  createLocalStorageRepository(localStorage).save(todos);
  expect(localStorage.getItem(STORAGE_KEY)).not.toBeNull();
  expect(createLocalStorageRepository(localStorage).load()).toEqual(todos);
});
