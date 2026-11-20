import { describe, expect, it } from "vitest";
import { describeTodoRepositoryContract } from "../domain/repository.contract.ts";
import type { Todo } from "../domain/todo.ts";
import { createLocalStorageRepository, STORAGE_KEY } from "./local-storage-repository.ts";

/** Storage em memória, novo a cada chamada. */
class MemoryStorage implements Storage {
  private map = new Map<string, string>();
  get length(): number {
    return this.map.size;
  }
  clear(): void {
    this.map.clear();
  }
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  key(index: number): string | null {
    return [...this.map.keys()][index] ?? null;
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
  setItem(key: string, value: string): void {
    this.map.set(key, String(value));
  }
  [name: string]: unknown;
}

const good: Todo = { id: "a", title: "A", description: "", dueDate: "2026-10-28", done: false };

function withRaw(raw: string) {
  const storage = new MemoryStorage();
  storage.setItem(STORAGE_KEY, raw);
  return createLocalStorageRepository(storage);
}

describeTodoRepositoryContract("MVP-P1-F05#1 repositório em localStorage (Storage em memória)", () =>
  createLocalStorageRepository(new MemoryStorage()),
);

describe("MVP-P1-F05#3 leitura tolerante", () => {
  it("MVP-P1-F05#3 chave ausente carrega lista vazia", () => {
    expect(createLocalStorageRepository(new MemoryStorage()).load()).toEqual([]);
  });

  it.each([
    ["JSON inválido", "{não é json"],
    ["texto vazio", ""],
    ["null", "null"],
    ["array na raiz", "[]"],
    ["sem version", JSON.stringify({ todos: [good] })],
    ["versão desconhecida", JSON.stringify({ version: 2, todos: [good] })],
    ["version como texto", JSON.stringify({ version: "1", todos: [good] })],
    ["todos que não é lista", JSON.stringify({ version: 1, todos: "x" })],
  ])("MVP-P1-F05#3 %s carrega lista vazia sem lançar", (_n, raw) => {
    expect(withRaw(raw).load()).toEqual([]);
  });

  it("MVP-P1-F05#3 descarta entradas inválidas e mantém as válidas, na ordem", () => {
    const other: Todo = { ...good, id: "b", dueDate: null, done: true };
    const raw = JSON.stringify({
      version: 1,
      todos: [good, null, 7, { id: "x" }, { ...good, id: "y", dueDate: "2026-02-30" }, other],
    });
    expect(withRaw(raw).load()).toEqual([good, other]);
  });
});

describe("MVP-P1-F05#4 gravação", () => {
  it("MVP-P1-F05#4 save grava só a chave todo-app/todos, com version 1", () => {
    const storage = new MemoryStorage();
    createLocalStorageRepository(storage).save([good]);
    expect(storage.length).toBe(1);
    expect(storage.key(0)).toBe("todo-app/todos");
    expect(JSON.parse(storage.getItem(STORAGE_KEY)!)).toEqual({ version: 1, todos: [good] });
  });

  it("MVP-P1-F05#4 erro do setItem (cota excedida) propaga para quem chamou", () => {
    const storage = new MemoryStorage();
    const quota = new Error("QuotaExceededError");
    storage.setItem = () => {
      throw quota;
    };
    expect(() => createLocalStorageRepository(storage).save([good])).toThrow(quota);
  });
});
