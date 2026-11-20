import { describe, expect, it } from "vitest";
import { editTodo } from "./edit-todo.ts";
import type { Todo } from "./todo.ts";

const make = (): Todo[] => [
  { id: "a", title: "A", description: "da", dueDate: "2026-10-01", done: false },
  { id: "b", title: "B", description: "db", dueDate: "2026-10-02", done: true },
  { id: "c", title: "C", description: "dc", dueDate: null, done: false },
];

describe("editTodo", () => {
  it("MVP-P1-F03#3 troca título, descrição e data, mantém id e done, sem mexer nos outros nem na ordem", () => {
    const list = make();
    const r = editTodo(list, "b", { title: "  Novo ", description: "nova", dueDate: "2027-01-31" });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.todo).toEqual({ id: "b", title: "Novo", description: "nova", dueDate: "2027-01-31", done: true });
    expect(r.list.map((t) => t.id)).toEqual(["a", "b", "c"]);
    expect(r.list[0]).toEqual(make()[0]);
    expect(r.list[2]).toEqual(make()[2]);
    expect(r.list).not.toBe(list);
    expect(list).toEqual(make());
  });

  it("MVP-P1-F03#3 limpa a data com texto vazio e mantém o que o patch não cita", () => {
    const r = editTodo(make(), "a", { dueDate: "" });
    expect(r.ok && r.todo).toEqual({ id: "a", title: "A", description: "da", dueDate: null, done: false });
  });

  it("MVP-P1-F03#4 título vazio ou data inválida devolve o erro do campo e nenhuma lista", () => {
    const t = editTodo(make(), "a", { title: "  " });
    expect(t.ok).toBe(false);
    if (!t.ok) expect(t.errors.title).toBeTruthy();
    expect("list" in t).toBe(false);
    const d = editTodo(make(), "a", { dueDate: "2026-02-30" });
    expect(d.ok).toBe(false);
    if (!d.ok) expect(d.errors.dueDate).toBeTruthy();
    const both = editTodo(make(), "a", { title: "", dueDate: "x" });
    if (!both.ok) expect(Object.keys(both.errors).sort()).toEqual(["dueDate", "title"]);
  });

  it("MVP-P1-F03#4 id inexistente devolve o erro notFound", () => {
    const r = editTodo(make(), "zzz", { title: "x" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.notFound).toBeTruthy();
  });
});
