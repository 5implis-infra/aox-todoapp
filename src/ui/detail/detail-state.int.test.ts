// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, it } from "vitest";
import { createLocalStorageRepository, STORAGE_KEY } from "../../storage/local-storage-repository.ts";
import { createDetailState } from "./detail-state.ts";

beforeEach(() => localStorage.removeItem(STORAGE_KEY));
afterEach(() => localStorage.removeItem(STORAGE_KEY));

it("MVP-P3-F02#6 um todo editado e outro excluído aparecem num novo repositório sobre o mesmo Storage", () => {
  const repository = createLocalStorageRepository(localStorage);
  repository.save([
    { id: "a", title: "A", description: "", dueDate: null, done: false },
    { id: "b", title: "B", description: "", dueDate: null, done: true },
    { id: "c", title: "C", description: "", dueDate: null, done: false },
  ]);
  expect(createDetailState({ repository, id: "a" }).save({ title: " A2 ", description: "d", dueDate: "2026-05-06" })).toBe(true);
  createDetailState({ repository, id: "b" }).remove();
  expect(createLocalStorageRepository(localStorage).load()).toEqual([
    { id: "a", title: "A2", description: "d", dueDate: "2026-05-06", done: false },
    { id: "c", title: "C", description: "", dueDate: null, done: false },
  ]);
});
