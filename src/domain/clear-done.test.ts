import { describe, expect, it } from "vitest";
import { clearDone } from "./clear-done.ts";
import { createMemoryRepository } from "./memory-repository.ts";
import { filterTodos } from "./filter-todos.ts";
import { isTodo } from "./todo.ts";
import type { Todo } from "./todo.ts";

const t = (id: string, done: boolean, dueDate: string | null = null): Todo => ({
  id,
  title: `T${id}`,
  description: `d${id}`,
  dueDate,
  done,
});

const allDone = (): Todo[] => [t("a", true), t("b", true), t("c", true)];
const allOpen = (): Todo[] => [t("a", false), t("b", false, "2026-10-28"), t("c", false)];
const mixed = (): Todo[] => [t("A", false), t("B", true), t("C", false, "2026-01-31"), t("D", true)];

describe("clearDone", () => {
  it("CLR-P1-F01#1 lista vazia, todos feitos e um único aberto", () => {
    expect(clearDone([])).toEqual([]);
    expect(clearDone(allDone())).toEqual([]);
    const one = [t("x", false)];
    expect(clearDone(one)).toEqual(one);
  });

  it("CLR-P1-F01#2 sem feitas devolve lista nova com os mesmos todos na ordem", () => {
    const list = allOpen();
    const out = clearDone(list);
    expect(out).not.toBe(list);
    expect(out).toEqual(list);
    out.push(t("z", false));
    out.shift();
    expect(list).toEqual(allOpen());
  });

  it("CLR-P1-F01#3 intercalados devolve [A, C] com os mesmos campos", () => {
    const list = mixed();
    const out = clearDone(list);
    expect(out.map((x) => x.id)).toEqual(["A", "C"]);
    expect(out[1]).toEqual({ id: "C", title: "TC", description: "dC", dueDate: "2026-01-31", done: false });
  });

  it("CLR-P1-F01#3 o resultado é igual ao de filterTodos(lista, open)", () => {
    for (const make of [() => [] as Todo[], allDone, allOpen, mixed]) {
      expect(clearDone(make())).toEqual(filterTodos(make(), "open"));
    }
  });

  it("CLR-P1-F01#4 ids repetidos: só o aberto fica (por done, não por id)", () => {
    const list = [t("same", false), t("same", true)];
    const out = clearDone(list);
    expect(out).toHaveLength(1);
    expect(out[0]?.done).toBe(false);
    const reversed = clearDone([t("same", true), t("same", false)]);
    expect(reversed).toEqual([t("same", false)]);
  });

  it("CLR-P1-F01#4 lista e todos congelados: não lança e a recebida não muda", () => {
    const list = mixed().map((x) => Object.freeze(x));
    Object.freeze(list);
    let out: Todo[] = [];
    expect(() => {
      out = clearDone(list);
    }).not.toThrow();
    expect(out.map((x) => x.id)).toEqual(["A", "C"]);
    expect(list).toEqual(mixed());
  });

  it("CLR-P1-F01#5 contract: o resultado passa em isTodo e volta igual do repositório", () => {
    for (const make of [() => [] as Todo[], allDone, allOpen, mixed]) {
      const out = clearDone(make());
      for (const todo of out) expect(isTodo(todo)).toBe(true);
      const repo = createMemoryRepository();
      repo.save(out);
      expect(repo.load()).toEqual(out);
    }
  });

  it("CLR-P1-F01#5 contract: uma saída fora do modelo falha em isTodo", () => {
    const broken = { ...t("a", false), done: "false" };
    expect(isTodo(broken)).toBe(false);
  });
});
