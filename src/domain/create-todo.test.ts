import { describe, expect, it } from "vitest";
import { createTodo } from "./create-todo.ts";
import type { Todo } from "./todo.ts";

const existing: Todo = { id: "a", title: "Antigo", description: "", dueDate: null, done: true };

describe("createTodo", () => {
  it("MVP-P1-F03#1 cria com título aparado, id recebido, padrões e no fim de uma nova lista", () => {
    const list = [existing];
    const snapshot = structuredClone(list);
    const r = createTodo(list, { title: "  Comprar pão " }, "novo");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.todo).toEqual({ id: "novo", title: "Comprar pão", description: "", dueDate: null, done: false });
    expect(r.list).toEqual([existing, r.todo]);
    expect(r.list).not.toBe(list);
    expect(list).toEqual(snapshot);
  });

  it("MVP-P1-F03#1 guarda descrição e data ISO; data vazia vira null", () => {
    const a = createTodo([], { title: "x", description: "d", dueDate: "2026-10-28" }, "1");
    expect(a.ok && a.todo).toMatchObject({ description: "d", dueDate: "2026-10-28" });
    const b = createTodo([], { title: "x", dueDate: "" }, "2");
    expect(b.ok && b.todo.dueDate).toBe(null);
  });

  it("MVP-P1-F03#2 recusa título vazio ou só com espaços, sem lançar", () => {
    for (const title of ["", "   ", "\t\n"]) {
      const r = createTodo([], { title }, "1");
      expect(r.ok).toBe(false);
      if (!r.ok) {
        expect(r.errors.title).toBeTruthy();
        expect(r.errors.dueDate).toBeUndefined();
      }
    }
  });

  it("MVP-P1-F03#2 recusa data fora do ISO e devolve os dois erros quando os dois falham", () => {
    for (const dueDate of ["28/10/2026", "2026-02-30"]) {
      const r = createTodo([], { title: "ok", dueDate }, "1");
      expect(r.ok).toBe(false);
      if (!r.ok) {
        expect(r.errors.dueDate).toBeTruthy();
        expect(r.errors.title).toBeUndefined();
      }
    }
    const both = createTodo([], { title: " ", dueDate: "2026-02-30" }, "1");
    expect(both.ok).toBe(false);
    if (!both.ok) expect(Object.keys(both.errors).sort()).toEqual(["dueDate", "title"]);
  });
});
