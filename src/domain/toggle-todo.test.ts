import { describe, expect, it } from "vitest";
import { toggleTodo } from "./toggle-todo.ts";
import type { Todo } from "./todo.ts";

const make = (): Todo[] => [
  { id: "a", title: "A", description: "da", dueDate: "2026-10-28", done: false },
  { id: "b", title: "B", description: "", dueDate: null, done: true },
  { id: "c", title: "C", description: "dc", dueDate: null, done: false },
];

describe("toggleTodo", () => {
  it("MVP-P1-F04#1 inverte só o done do todo do id, sem mudar os outros campos nem os outros todos", () => {
    const list = make();
    const out = toggleTodo(list, "a");
    expect(out).not.toBe(list);
    expect(out[0]).toEqual({ ...list[0], done: true });
    expect(out[1]).toEqual(list[1]);
    expect(out[2]).toEqual(list[2]);
    expect(toggleTodo(list, "b")[1]?.done).toBe(false);
  });

  it("MVP-P1-F04#1 não muta a lista recebida", () => {
    const list = make();
    toggleTodo(list, "a");
    expect(list).toEqual(make());
  });

  it("MVP-P1-F04#1 alternar duas vezes volta ao estado inicial", () => {
    const list = make();
    expect(toggleTodo(toggleTodo(list, "c"), "c")).toEqual(list);
  });

  it("MVP-P1-F04#1 id inexistente devolve uma lista igual à recebida", () => {
    const list = make();
    const out = toggleTodo(list, "zzz");
    expect(out).toEqual(list);
    expect(out).not.toBe(list);
  });
});
