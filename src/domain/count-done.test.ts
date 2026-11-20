import { describe, expect, it } from "vitest";
import { countDone } from "./count-done.ts";
import { filterTodos } from "./filter-todos.ts";
import type { Todo } from "./todo.ts";

const t = (id: string, done: boolean): Todo => ({ id, title: id, description: "", dueDate: null, done });
const mixed = (): Todo[] => [t("a", false), t("b", true), t("c", false), t("d", true), t("e", false)];
const allDone = (): Todo[] => [t("a", true), t("b", true)];
const allOpen = (): Todo[] => [t("a", false), t("b", false), t("c", false), t("d", false)];
const middle = (): Todo[] => [t("a", false), t("b", true), t("c", false)];

describe("countDone", () => {
  it("DFT-P1-F01#1 lista vazia devolve 0 de 0", () => {
    expect(countDone([])).toEqual({ done: 0, total: 0 });
  });

  it("DFT-P1-F01#2 intercalados, todos feitos, todos abertos e só o do meio", () => {
    expect(countDone(mixed())).toEqual({ done: 2, total: 5 });
    const d = allDone();
    expect(countDone(d)).toEqual({ done: d.length, total: d.length });
    const o = allOpen();
    expect(countDone(o)).toEqual({ done: 0, total: o.length });
    expect(countDone(middle())).toEqual({ done: 1, total: 3 });
  });

  it("DFT-P1-F01#3 igual a filterTodos done, não muda a lista e aceita congelados", () => {
    for (const make of [() => [], mixed, allDone, allOpen, middle]) {
      const list = make();
      const r = countDone(list);
      expect(r.done).toBe(filterTodos(list, "done").length);
      expect(r.total).toBe(list.length);
      expect(list).toEqual(make());
      const frozen = make().map((x) => Object.freeze(x));
      Object.freeze(frozen);
      expect(() => countDone(frozen)).not.toThrow();
    }
  });
});
