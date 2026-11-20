export function formatOpenCount(n: number): string {
  return n === 1 ? "1 aberta" : `${n} abertas`;
}

export function renderOpenCounter({ count }: { count: number }): HTMLElement {
  const p = document.createElement("p");
  p.setAttribute("role", "status");
  p.textContent = formatOpenCount(count);
  return p;
}
