export function formatDoneFooter(done: number, total: number): string {
  return done === 1 ? `1 feita de ${total}` : `${done} feitas de ${total}`;
}

export function renderDoneFooter({ done, total }: { done: number; total: number }): HTMLElement | null {
  if (total === 0) return null;
  const footer = document.createElement("footer");
  footer.textContent = formatDoneFooter(done, total);
  return footer;
}
