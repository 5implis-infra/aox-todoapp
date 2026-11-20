import { describe, expect, it } from "vitest";
import { filterTodos } from "./filter-todos.ts";
import type { Todo, TodoFilter } from "./todo.ts";

const make = (): Todo[] => [
  { id: "a", title: "A", description: "", dueDate: null, done: true },
  { id: "b", title: "B", description: "", dueDate: null, done: false },
  { id: "c", title: "C", description: "", dueDate: null, done: true },
  { id: "d", title: "D", description: "", dueDate: null, done: false },
];

describe("filterTodos", () => {
  it("MVP-P1-F04#3 all devolve todos, na ordem original, numa lista nova", () => {
    const list = make();
    const out = filterTodos(list, "all");
    expect(out).toEqual(list);
    expect(out).not.toBe(list);
  });

  it("MVP-P1-F04#3 open devolve só os não feitos, na ordem original", () => {
    expect(filterTodos(make(), "open").map((t) => t.id)).toEqual(["b", "d"]);
  });

  it("MVP-P1-F04#3 done devolve só os feitos, na ordem original", () => {
    expect(filterTodos(make(), "done").map((t) => t.id)).toEqual(["a", "c"]);
  });

  it("MVP-P1-F04#3 lista vazia devolve lista vazia em cada filtro", () => {
    for (const f of ["all", "open", "done"] as TodoFilter[]) {
      expect(filterTodos([], f)).toEqual([]);
    }
  });

  it("MVP-P1-F04#3 não muta a lista recebida", () => {
    const list = make();
    for (const f of ["all", "open", "done"] as TodoFilter[]) filterTodos(list, f);
    expect(list).toEqual(make());
  });
});
