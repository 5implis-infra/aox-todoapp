// Suíte de contrato do TodoRepository (ADR 0002). Cada implementação a roda
// nos seus testes; o factory cria um repositório novo e isolado a cada teste.

import { describe, expect, it } from "vitest";
import type { TodoRepository } from "./repository.ts";
import type { Todo } from "./todo.ts";

function sample(id: string, patch: Partial<Todo> = {}): Todo {
  return { id, title: `Tarefa ${id}`, description: "", dueDate: null, done: false, ...patch };
}

export interface ContractCase {
  name: string;
  run(): void;
}

/** Os casos do contrato como dados: `describeTodoRepositoryContract` os registra
 * no vitest, e o teste da suíte os roda contra uma implementação quebrada. */
export function todoRepositoryContractCases(factory: () => TodoRepository): ContractCase[] {
  return [
    {
      name: "MVP-P1-S01#3 um repositório novo carrega lista vazia",
      run() {
        expect(factory().load()).toEqual([]);
      },
    },
    {
      name: "MVP-P1-S01#3 save seguido de load devolve os mesmos todos, na mesma ordem",
      run() {
        const repo = factory();
        const todos = [
          sample("c", { dueDate: "2026-10-28", done: true }),
          sample("a", { description: "detalhe" }),
          sample("b"),
        ];
        repo.save(todos);
        expect(repo.load()).toEqual(todos);
      },
    },
    {
      name: "MVP-P1-S01#3 um segundo save substitui a coleção anterior",
      run() {
        const repo = factory();
        repo.save([sample("a"), sample("b")]);
        repo.save([sample("c")]);
        expect(repo.load()).toEqual([sample("c")]);
        repo.save([]);
        expect(repo.load()).toEqual([]);
      },
    },
    {
      name: "MVP-P1-S01#3 mutar a lista devolvida por load não altera o guardado",
      run() {
        const repo = factory();
        repo.save([sample("a"), sample("b")]);
        const first = repo.load();
        first.push(sample("x"));
        first[0]!.title = "mutado";
        first.reverse();
        expect(repo.load()).toEqual([sample("a"), sample("b")]);
      },
    },
    {
      name: "MVP-P1-S01#3 mutar a lista passada a save não altera o guardado",
      run() {
        const repo = factory();
        const input = [sample("a"), sample("b")];
        repo.save(input);
        input.push(sample("x"));
        input[0]!.done = true;
        input.reverse();
        expect(repo.load()).toEqual([sample("a"), sample("b")]);
      },
    },
  ];
}

export function describeTodoRepositoryContract(name: string, factory: () => TodoRepository): void {
  describe(`${name} cumpre o contrato do TodoRepository`, () => {
    for (const c of todoRepositoryContractCases(factory)) it(c.name, () => c.run());
  });
}
