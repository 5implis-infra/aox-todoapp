import { describe, expect, it } from "vitest";
import { isIsoDate, isTodo, type Todo } from "./todo.ts";

describe("isIsoDate", () => {
  it("MVP-P1-S01#1 aceita datas de calendário reais, inclusive 29 de fevereiro bissexto", () => {
    for (const ok of ["2026-10-28", "2028-02-29", "2000-02-29", "2026-12-31", "2026-04-30"]) {
      expect(isIsoDate(ok), ok).toBe(true);
    }
  });

  it("MVP-P1-S01#1 recusa datas inexistentes, fora do formato e valores que não são texto", () => {
    const bad: unknown[] = [
      "2026-02-29", "1900-02-29", "2026-13-01", "2026-00-10", "2026-04-31", "2026-01-00",
      "26-10-28", "2026-1-5", "2026-10-28T00:00", " 2026-10-28", "2026-10-28\n", "",
      null, undefined, 20261028, new Date(0), {}, ["2026-10-28"],
    ];
    for (const value of bad) {
      expect(isIsoDate(value), String(value)).toBe(false);
    }
  });

  it("MVP-P1-S01#1 o resultado não depende do fuso do processo", () => {
    const original = process.env.TZ;
    try {
      const results = ["UTC", "Pacific/Kiritimati", "Pacific/Pago_Pago", "America/Sao_Paulo"].map(
        (tz) => {
          process.env.TZ = tz;
          return ["2026-10-28", "2028-02-29", "2026-02-29", "2026-03-08"].map((d) => isIsoDate(d));
        },
      );
      for (const r of results) expect(r).toEqual([true, true, false, true]);
    } finally {
      if (original === undefined) delete process.env.TZ;
      else process.env.TZ = original;
    }
  });
});

describe("isTodo", () => {
  const base: Todo = { id: "1", title: "t", description: "", dueDate: null, done: false };

  it("MVP-P1-S01#2 aceita Todo com dueDate null e com data ISO", () => {
    expect(isTodo(base)).toBe(true);
    expect(isTodo({ ...base, dueDate: "2026-10-28", done: true })).toBe(true);
  });

  it("MVP-P1-S01#2 recusa campo ausente", () => {
    for (const key of Object.keys(base)) {
      const { [key as keyof Todo]: _omitted, ...rest } = base;
      expect(isTodo(rest), key).toBe(false);
    }
  });

  it("MVP-P1-S01#2 recusa tipo errado, id vazio e dueDate fora do formato", () => {
    const bad: unknown[] = [
      { ...base, done: "false" },
      { ...base, id: "" },
      { ...base, id: 1 },
      { ...base, title: 1 },
      { ...base, description: null },
      { ...base, dueDate: "2026-02-29" },
      { ...base, dueDate: "28/10/2026" },
      { ...base, dueDate: undefined },
      null, undefined, "todo", 1, [],
    ];
    for (const value of bad) expect(isTodo(value)).toBe(false);
  });
});
