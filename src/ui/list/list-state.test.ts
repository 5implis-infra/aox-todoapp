import { describe, expect, it, vi } from "vitest";
import { createMemoryRepository } from "../../domain/memory-repository.ts";
import type { TodoRepository } from "../../domain/repository.ts";
import type { Todo } from "../../domain/todo.ts";
import { createListState } from "./list-state.ts";

const A: Todo = { id: "a", title: "A", description: "", dueDate: null, done: false };
const B: Todo = { id: "b", title: "B", description: "", dueDate: null, done: true };

function setup(initial: Todo[] = [A, B]) {
  const repository = createMemoryRepository(initial);
  const save = vi.spyOn(repository, "save");
  const ids = ["n1", "n2", "n3"];
  const state = createListState({ repository, newId: () => ids.shift() ?? "x" });
  return { repository: repository as TodoRepository, save, state };
}

describe("createListState", () => {
  it("MVP-P2-F01#1 mostra os dois todos na ordem do repositório, filtro all, sem erro", () => {
    const { state } = setup();
    expect(state.getVisibleTodos()).toEqual([A, B]);
    expect(state.getFilter()).toBe("all");
    expect(state.getTitleError()).toBeNull();
  });

  it("MVP-P2-F01#2 adiciona título válido aparado, ao fim, salva a lista inteira e aceita", () => {
    const { state, save, repository } = setup();
    expect(state.addTodo("  Novo  ")).toBe(true);
    const expected = [A, B, { id: "n1", title: "Novo", description: "", dueDate: null, done: false }];
    expect(save).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledWith(expected);
    expect(repository.load()).toEqual(expected);
    expect(state.getTitleError()).toBeNull();
  });

  it("MVP-P2-F01#2 título vazio ou só espaços não salva, recusa e mantém a mensagem até a próxima aceita", () => {
    const { state, save } = setup();
    expect(state.addTodo("")).toBe(false);
    expect(state.addTodo("   ")).toBe(false);
    expect(save).not.toHaveBeenCalled();
    expect(state.getTitleError()).toBe("Informe um título.");
    state.setFilter("done");
    expect(state.getTitleError()).toBe("Informe um título.");
    expect(state.addTodo("ok")).toBe(true);
    expect(state.getTitleError()).toBeNull();
  });

  it("MVP-P2-F01#3 alterna o done pelo id e salva; filtros open e done mantêm a ordem; trocar filtro não salva", () => {
    const { state, save, repository } = setup([A, B, { ...A, id: "c", title: "C" }]);
    state.toggleDone("a");
    expect(save).toHaveBeenCalledTimes(1);
    expect(repository.load().map((t) => t.done)).toEqual([true, true, false]);
    save.mockClear();
    state.setFilter("open");
    expect(state.getVisibleTodos().map((t) => t.id)).toEqual(["c"]);
    state.setFilter("done");
    expect(state.getVisibleTodos().map((t) => t.id)).toEqual(["a", "b"]);
    state.setFilter("all");
    expect(state.getVisibleTodos().map((t) => t.id)).toEqual(["c", "a", "b"]);
    expect(save).not.toHaveBeenCalled();
  });

  it("MVP-P2-F01#4 notifica cada inscrito uma vez por ação e para depois do cancelamento", () => {
    const { state } = setup();
    const one = vi.fn();
    const two = vi.fn();
    const cancelOne = state.subscribe(one);
    state.subscribe(two);
    state.addTodo("x");
    expect([one.mock.calls.length, two.mock.calls.length]).toEqual([1, 1]);
    state.toggleDone("a");
    expect([one.mock.calls.length, two.mock.calls.length]).toEqual([2, 2]);
    state.setFilter("open");
    expect([one.mock.calls.length, two.mock.calls.length]).toEqual([3, 3]);
    cancelOne();
    state.setFilter("all");
    expect([one.mock.calls.length, two.mock.calls.length]).toEqual([3, 4]);
  });
});

describe("getOpenCount", () => {
  const C: Todo = { id: "c", title: "C", description: "", dueDate: null, done: false };

  it("CNT-P1-F03#1 conta as abertas em qualquer filtro e acompanha add e toggle", () => {
    const { state } = setup([A2(), B, C]);
    for (const f of ["all", "open", "done"] as const) {
      state.setFilter(f);
      expect(state.getOpenCount()).toBe(2);
    }
    expect(state.addTodo("D")).toBe(true);
    expect(state.getOpenCount()).toBe(3);
    state.toggleDone("a");
    expect(state.getOpenCount()).toBe(2);
    state.toggleDone("a");
    expect(state.getOpenCount()).toBe(3);
  });

  it("CNT-P1-F03#1 addTodo recusado não muda a contagem", () => {
    const { state } = setup([A2(), B, C]);
    expect(state.addTodo("")).toBe(false);
    expect(state.getOpenCount()).toBe(2);
  });
});

function A2(): Todo {
  return { ...A };
}

describe("createListState clearDone", () => {
  const T = (id: string, done: boolean): Todo => ({ id, title: id.toUpperCase(), description: "", dueDate: null, done });
  const [a, b, c, d] = [T("a", false), T("b", true), T("c", false), T("d", true)];

  it("CLR-P1-F03#1 getDoneCount conta as feitas em qualquer filtro e clearDone deixa [A, C], notifica uma vez e mantém o filtro", () => {
    const { state, repository } = setup([a, b, c, d]);
    for (const f of ["all", "open", "done"] as const) {
      state.setFilter(f);
      expect(state.getDoneCount()).toBe(2);
    }
    state.setFilter("open");
    const listener = vi.fn();
    state.subscribe(listener);
    state.clearDone();
    expect(repository.load()).toEqual([a, c]);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(state.getFilter()).toBe("open");
    expect(state.getDoneCount()).toBe(0);
  });

  it("CLR-P1-F03#1 bordas: repositório vazio e só abertos dão 0 e clearDone não lança nem muda o repositório", () => {
    for (const initial of [[], [a, c]]) {
      const { state, repository } = setup(initial);
      expect(state.getDoneCount()).toBe(0);
      expect(() => state.clearDone()).not.toThrow();
      expect(repository.load()).toEqual(initial);
    }
  });

  it("OPF-P1-F02#1 a lista visível põe as abertas antes das feitas em cada filtro, sem salvar", () => {
    const C: Todo = { ...A, id: "c", title: "C" };
    const { state, save, repository } = setup([A, B, C]);
    expect(state.getVisibleTodos().map((t) => t.id)).toEqual(["a", "c", "b"]);
    state.setFilter("open");
    expect(state.getVisibleTodos().map((t) => t.id)).toEqual(["a", "c"]);
    state.setFilter("done");
    expect(state.getVisibleTodos().map((t) => t.id)).toEqual(["b"]);
    expect(save).not.toHaveBeenCalled();
    expect(repository.load().map((t) => t.id)).toEqual(["a", "b", "c"]);
  });

  it("OPF-P1-F02#2 alternar e adicionar mudam só a exibição; desmarcar devolve à posição de criação", () => {
    const C: Todo = { ...A, id: "c", title: "C" };
    const { state, repository } = setup([A, { ...B, done: false }, C]);
    const ids = () => state.getVisibleTodos().map((t) => t.id);
    state.toggleDone("b");
    expect(ids()).toEqual(["a", "c", "b"]);
    expect(repository.load().map((t) => t.id)).toEqual(["a", "b", "c"]);
    state.toggleDone("b");
    expect(ids()).toEqual(["a", "b", "c"]);
    state.toggleDone("b");
    expect(state.addTodo("D")).toBe(true);
    expect(ids()).toEqual(["a", "c", "n1", "b"]);
  });
});

describe("createListState getDoneSummary", () => {
  const T = (id: string, done: boolean): Todo => ({ id, title: id.toUpperCase(), description: "", dueDate: null, done });

  it("DFT-P1-F03#1 resume feitas e total em qualquer filtro e acompanha add, toggle, add recusado e clearDone", () => {
    const { state } = setup([T("a", false), T("b", true), T("c", false)]);
    for (const f of ["all", "open", "done"] as const) {
      state.setFilter(f);
      expect(state.getDoneSummary()).toEqual({ done: 1, total: 3 });
    }
    expect(state.addTodo("D")).toBe(true);
    expect(state.getDoneSummary()).toEqual({ done: 1, total: 4 });
    state.toggleDone("a");
    expect(state.getDoneSummary()).toEqual({ done: 2, total: 4 });
    expect(state.addTodo("  ")).toBe(false);
    expect(state.getDoneSummary()).toEqual({ done: 2, total: 4 });
    state.clearDone();
    expect(state.getDoneSummary()).toEqual({ done: 0, total: 2 });
  });
});
