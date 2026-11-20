import { describe, expect, it } from "vitest";
import { createMemoryRepository } from "./memory-repository.ts";
import { describeTodoRepositoryContract, todoRepositoryContractCases } from "./repository.contract.ts";
import type { TodoRepository } from "./repository.ts";
import type { Todo } from "./todo.ts";

describeTodoRepositoryContract("MVP-P1-S01#4 repositório em memória", () => createMemoryRepository());

// De propósito errado: guarda e devolve a mesma lista, sem copiar.
function createLeakyRepository(): TodoRepository {
  let stored: Todo[] = [];
  return {
    load: () => stored,
    save: (todos) => {
      stored = todos as Todo[];
    },
  };
}

describe("a suíte de contrato pega um repositório que não copia", () => {
  const failing = [
    "mutar a lista devolvida por load não altera o guardado",
    "mutar a lista passada a save não altera o guardado",
  ];

  it("MVP-P1-S01#4 falha nos casos de cópia e passa nos demais", () => {
    const outcome = new Map<string, boolean>();
    for (const c of todoRepositoryContractCases(createLeakyRepository)) {
      try {
        c.run();
        outcome.set(c.name, true);
      } catch {
        outcome.set(c.name, false);
      }
    }
    const failed = [...outcome].filter(([, ok]) => !ok).map(([n]) => n);
    expect(failed.length).toBe(failing.length);
    for (const f of failing) expect(failed.some((n) => n.endsWith(f))).toBe(true);
  });
});
