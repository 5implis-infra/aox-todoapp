import { describe, expect, it } from "vitest";
import { countOpen } from "./count-open.ts";
import { filterTodos } from "./filter-todos.ts";
import type { Todo } from "./todo.ts";

const t = (id: string, done: boolean): Todo => ({ id, title: id, description: "", dueDate: null, done });
const mixed = (): Todo[] => [t("a", false), t("b", true), t("c", false), t("d", true), t("e", false)];
const allDone = (): Todo[] => [t("a", true), t("b", true)];
const allOpen = (): Todo[] => [t("a", false), t("b", false), t("c", false), t("d", false)];

describe("countOpen", () => {
  it("CNT-P1-F01#1 lista vazia devolve 0", () => {
    expect(countOpen([])).toBe(0);
  });

  it("CNT-P1-F01#2 três abertos e dois feitos intercalados devolve 3", () => {
    expect(countOpen(mixed())).toBe(3);
  });

  it("CNT-P1-F01#2 todos feitos devolve 0 e todos abertos devolve o tamanho", () => {
    expect(countOpen(allDone())).toBe(0);
    const open = allOpen();
    expect(countOpen(open)).toBe(open.length);
  });

  it("CNT-P1-F01#3 igual ao tamanho de filterTodos open e não muda a lista", () => {
    for (const make of [() => [], mixed, allDone, allOpen]) {
      const list = make();
      expect(countOpen(list)).toBe(filterTodos(list, "open").length);
      expect(list).toEqual(make());
    }
  });
});
