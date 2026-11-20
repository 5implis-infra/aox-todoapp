// @vitest-environment happy-dom
import { expect, it } from "vitest";
import { formatOpenCount, renderOpenCounter } from "./open-counter.ts";

it.each([
  [0, "0 abertas"],
  [1, "1 aberta"],
  [2, "2 abertas"],
  [12, "12 abertas"],
])("CNT-P1-F02#1 formatOpenCount(%i) = %s", (n, text) => {
  expect(formatOpenCount(n)).toBe(text);
});

it.each([
  [1, "1 aberta"],
  [3, "3 abertas"],
])("CNT-P1-F02#2 renderOpenCounter count=%i tem papel status e texto puro", (count, text) => {
  const el = renderOpenCounter({ count });
  expect(el.getAttribute("role")).toBe("status");
  expect(el.textContent).toBe(text);
  expect(el.childNodes.length).toBe(1);
  expect(el.childNodes[0]?.nodeType).toBe(3);
  expect(el.children.length).toBe(0);
});
