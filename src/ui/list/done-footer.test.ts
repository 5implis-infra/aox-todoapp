// @vitest-environment happy-dom
import { expect, it } from "vitest";
import { formatDoneFooter, renderDoneFooter } from "./done-footer.ts";

it.each([
  [0, 3, "0 feitas de 3"],
  [1, 3, "1 feita de 3"],
  [2, 5, "2 feitas de 5"],
  [1, 1, "1 feita de 1"],
  [12, 12, "12 feitas de 12"],
])("DFT-P1-F02#1 formatDoneFooter(%i, %i) = %s", (done, total, text) => {
  expect(formatDoneFooter(done, total)).toBe(text);
});

it.each([
  [1, 3, "1 feita de 3"],
  [2, 5, "2 feitas de 5"],
])("DFT-P1-F02#2 renderDoneFooter %i/%i devolve footer com texto puro e sem role", (done, total, text) => {
  const el = renderDoneFooter({ done, total });
  expect(el?.tagName).toBe("FOOTER");
  expect(el?.textContent).toBe(text);
  expect(el?.childNodes.length).toBe(1);
  expect(el?.childNodes[0]?.nodeType).toBe(3);
  expect(el?.hasAttribute("role")).toBe(false);
});

it("DFT-P1-F02#2 renderDoneFooter com total 0 devolve null", () => {
  expect(renderDoneFooter({ done: 0, total: 0 })).toBeNull();
});
