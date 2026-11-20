import { expect, it } from "vitest";
import { APP_TITLE, formatPageTitle } from "./page-title.ts";

it("OTI-P1-F01#1 formatPageTitle(0) devolve exatamente o título base", () => {
  expect(formatPageTitle(0)).toBe("Todo app");
  expect(formatPageTitle(0)).toBe(APP_TITLE);
});

it.each([
  [1, "Todo app (1)"],
  [3, "Todo app (3)"],
  [12, "Todo app (12)"],
])("OTI-P1-F01#2 formatPageTitle(%i) = %s", (n, text) => {
  expect(formatPageTitle(n)).toBe(text);
});
