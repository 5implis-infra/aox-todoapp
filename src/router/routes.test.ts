import { describe, expect, it } from "vitest";
import { hrefFor, parseRoute, type Route } from "./routes.ts";

describe("routes", () => {
  it("MVP-P3-F01#1 lê a lista e o detalhe, decodificando o id", () => {
    for (const h of ["", "#", "#/"]) expect(parseRoute(h)).toEqual({ name: "list" });
    expect(parseRoute("#/todo/abc")).toEqual({ name: "detail", id: "abc" });
    expect(parseRoute("/todo/abc")).toEqual({ name: "detail", id: "abc" });
    expect(parseRoute("#/todo/a%20b")).toEqual({ name: "detail", id: "a b" });
  });

  it("MVP-P3-F01#2 hash desconhecido ou malformado vira a lista, sem exceção", () => {
    for (const h of ["#/xyz", "#/todo/", "#/todo/a/b", "#/todo/%E0%A4%A"]) {
      expect(() => parseRoute(h)).not.toThrow();
      expect(parseRoute(h)).toEqual({ name: "list" });
    }
  });

  it("MVP-P3-F01#3 hrefFor codifica o id e faz ida e volta", () => {
    expect(hrefFor({ name: "list" })).toBe("#/");
    expect(hrefFor({ name: "detail", id: "a b" })).toBe("#/todo/a%20b");
    for (const id of ["a b", "a/b", "a#b", "100%", "x%20y", "ç"]) {
      const r: Route = { name: "detail", id };
      expect(parseRoute(hrefFor(r))).toEqual(r);
    }
  });
});
