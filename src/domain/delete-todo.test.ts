import { describe, expect, it } from "vitest";
import { deleteTodo } from "./delete-todo.ts";
import type { Todo } from "./todo.ts";

const make = (): Todo[] => [
  { id: "a", title: "A", description: "", dueDate: null, done: false },
  { id: "b", title: "B", description: "", dueDate: null, done: true },
  { id: "c", title: "C", description: "", dueDate: "2026-10-28", done: false },
];

describe("deleteTodo", () => {
  it("MVP-P1-F04#2 remove só o todo do id e mantém a ordem dos demais", () => {
    const list = make();
    expect(deleteTodo(list, "b").map((t) => t.id)).toEqual(["a", "c"]);
    expect(deleteTodo(list, "a").map((t) => t.id)).toEqual(["b", "c"]);
    expect(deleteTodo(list, "c").map((t) => t.id)).toEqual(["a", "b"]);
  });

  it("MVP-P1-F04#2 id inexistente devolve uma lista igual, sem erro", () => {
    const list = make();
    const out = deleteTodo(list, "zzz");
    expect(out).toEqual(list);
    expect(out).not.toBe(list);
    expect(deleteTodo([], "a")).toEqual([]);
  });

  it("MVP-P1-F04#2 a lista recebida continua com todos os itens", () => {
    const list = make();
    deleteTodo(list, "b");
    expect(list).toEqual(make());
  });
});
