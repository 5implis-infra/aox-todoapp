import { describe, expect, it } from "vitest";
import { filterTodos } from "./filter-todos.ts";
import { sortOpenFirst } from "./sort-open-first.ts";
import type { Todo } from "./todo.ts";

const t = (id: string, done: boolean, title = id.toUpperCase()): Todo => ({
  id,
  title,
  description: `d-${id}`,
  dueDate: null,
  done,
});
const ids = (l: readonly Todo[]) => l.map((x) => x.id);

const lists: Todo[][] = [
  [],
  [t("a", false), t("b", false), t("c", false)],
  [t("a", true), t("b", true), t("c", true)],
  [t("a", false), t("b", true), t("c", false), t("d", true), t("e", false)],
  [t("a", false), t("b", true), t("c", false)],
];

describe("sortOpenFirst", () => {
  it("OPF-P1-F01#1 bordas de grupo: vazia, só abertos, só feitos, em lista nova", () => {
    expect(sortOpenFirst([])).toEqual([]);
    for (const list of [lists[1]!, lists[2]!]) {
      const out = sortOpenFirst(list);
      expect(ids(out)).toEqual(["a", "b", "c"]);
      expect(out).not.toBe(list);
      out.push(t("z", false));
      out.shift();
      expect(ids(list)).toEqual(["a", "b", "c"]);
    }
    const empty: Todo[] = [];
    const e = sortOpenFirst(empty);
    expect(e).not.toBe(empty);
    e.push(t("z", false));
    expect(empty).toEqual([]);
  });

  it("OPF-P1-F01#2 intercalados: abertos primeiro, mesmos todos", () => {
    const list = lists[3]!;
    const out = sortOpenFirst(list);
    expect(ids(out)).toEqual(["a", "c", "e", "b", "d"]);
    for (const todo of out) expect(todo).toEqual(list.find((x) => x.id === todo.id));
    expect(ids(sortOpenFirst(lists[4]!))).toEqual(["a", "c", "b"]);
  });

  it("OPF-P1-F01#3 estabilidade, igualdade com filterTodos, tamanho e idempotência", () => {
    const same = [t("1", true, "X"), t("2", false, "X"), t("3", true, "X"), t("4", false, "X")];
    expect(ids(sortOpenFirst(same))).toEqual(["2", "4", "1", "3"]);
    for (const list of [...lists, same]) {
      const out = sortOpenFirst(list);
      expect(out).toEqual([...filterTodos(list, "open"), ...filterTodos(list, "done")]);
      expect(out).toHaveLength(list.length);
      expect(sortOpenFirst(out)).toEqual(out);
    }
  });

  it("OPF-P1-F01#4 entrada congelada: não lança e não muda a lista", () => {
    const list = Object.freeze(lists[3]!.map((x) => Object.freeze({ ...x })));
    expect(() => sortOpenFirst(list)).not.toThrow();
    expect(ids(list)).toEqual(["a", "b", "c", "d", "e"]);
  });
});
