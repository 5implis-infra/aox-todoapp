export function formatClearDoneConfirm(n: number): string {
  return n === 1 ? "Excluir 1 tarefa feita?" : `Excluir ${n} tarefas feitas?`;
}

export function renderClearDoneButton({
  doneCount,
  onClear,
}: {
  doneCount: number;
  onClear: () => void;
}): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Limpar feitas";
  button.disabled = doneCount === 0;
  button.addEventListener("click", () => onClear());
  return button;
}
