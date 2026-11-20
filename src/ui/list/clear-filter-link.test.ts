// @vitest-environment happy-dom
import { expect, it, vi } from "vitest";
import { hrefFor } from "../../router/routes.ts";
import { hasActiveFilter, renderClearFilterLink } from "./clear-filter-link.ts";

it("CLF-P1-F01#1 hasActiveFilter: false com all, true com open e done", () => {
  expect(hasActiveFilter("all")).toBe(false);
  expect(hasActiveFilter("open")).toBe(true);
  expect(hasActiveFilter("done")).toBe(true);
});

it("CLF-P1-F01#2 devolve null com all e um link com open e done", () => {
  expect(renderClearFilterLink({ filter: "all", onClear: vi.fn() })).toBeNull();
  for (const filter of ["open", "done"] as const) {
    const el = renderClearFilterLink({ filter, onClear: vi.fn() });
    expect(el?.tagName).toBe("A");
    expect(el?.textContent).toBe("Limpar filtro");
    expect(el?.getAttribute("href")).toBe(hrefFor({ name: "list" }));
  }
});

it("CLF-P1-F01#3 clique chama onClear uma vez e cancela a navegação", () => {
  const onClear = vi.fn();
  const el = renderClearFilterLink({ filter: "open", onClear })!;
  expect(onClear).not.toHaveBeenCalled();
  const ev = new MouseEvent("click", { bubbles: true, cancelable: true });
  el.dispatchEvent(ev);
  expect(onClear).toHaveBeenCalledTimes(1);
  expect(onClear).toHaveBeenCalledWith();
  expect(ev.defaultPrevented).toBe(true);
});
