import { describe, expect, it, vi } from "vitest";
import { DUE_DATE_INVALID_MESSAGE, TITLE_REQUIRED_MESSAGE } from "../../domain/create-todo.ts";
import { createMemoryRepository } from "../../domain/memory-repository.ts";
import type { Todo } from "../../domain/todo.ts";
import { createDetailState } from "./detail-state.ts";

const A: Todo = { id: "a", title: "A", description: "", dueDate: null, done: true };
const B: Todo = { id: "b", title: "B", description: "x", dueDate: "2026-01-01", done: false };

function setup(id = "a") {
  const repository = createMemoryRepository([A, B]);
  const save = vi.spyOn(repository, "save");
  return { repository, save, state: createDetailState({ repository, id }) };
}

describe("createDetailState", () => {
  it("MVP-P3-F02#1 devolve o todo do id e nenhum erro; id inexistente devolve null", () => {
    const { state } = setup();
    expect(state.getTodo()).toEqual(A);
    expect(state.getErrors()).toEqual({});
    expect(setup("zzz").state.getTodo()).toBeNull();
  });

  it("MVP-P3-F02#2 salva válido: título aparado, no mesmo lugar, done e outro todo intactos", () => {
    const { state, save, repository } = setup();
    expect(state.save({ title: "  Novo  ", description: "d", dueDate: "2026-03-04" })).toBe(true);
    const expected = [{ ...A, title: "Novo", description: "d", dueDate: "2026-03-04" }, B];
    expect(save).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledWith(expected);
    expect(repository.load()).toEqual(expected);
  });

  it("MVP-P3-F02#2 data vazia grava dueDate null", () => {
    const { state, repository } = setup("b");
    expect(state.save({ title: "B", description: "x", dueDate: "" })).toBe(true);
    expect(repository.load()[1]!.dueDate).toBeNull();
  });

  it("MVP-P3-F02#3 título vazio ou data inválida não salva, recusa e guarda erros até a próxima aceita", () => {
    const { state, save } = setup();
    expect(state.save({ title: "   ", description: "", dueDate: "" })).toBe(false);
    expect(state.getErrors()).toEqual({ title: TITLE_REQUIRED_MESSAGE });
    expect(state.save({ title: "ok", description: "", dueDate: "2026-02-30" })).toBe(false);
    expect(state.getErrors()).toEqual({ dueDate: DUE_DATE_INVALID_MESSAGE });
    expect(save).not.toHaveBeenCalled();
    expect(state.save({ title: "ok", description: "", dueDate: "" })).toBe(true);
    expect(state.getErrors()).toEqual({});
  });

  it("MVP-P3-F02#4 exclui só o todo do id e grava os outros; id inexistente não grava", () => {
    const { state, save, repository } = setup();
    state.remove();
    expect(save).toHaveBeenCalledWith([B]);
    expect(repository.load()).toEqual([B]);
    const other = setup("zzz");
    other.state.remove();
    expect(other.save).not.toHaveBeenCalled();
  });

  it("MVP-P3-F02#5 notifica cada inscrito uma vez por gravação (aceita ou recusada) e exclusão; cancelado não recebe", () => {
    const { state } = setup();
    const one = vi.fn();
    const two = vi.fn();
    const cancel = state.subscribe(one);
    state.subscribe(two);
    state.save({ title: "ok", description: "", dueDate: "" });
    state.save({ title: "", description: "", dueDate: "" });
    state.remove();
    expect(one).toHaveBeenCalledTimes(3);
    expect(two).toHaveBeenCalledTimes(3);
    cancel();
    state.remove();
    expect(one).toHaveBeenCalledTimes(3);
    expect(two).toHaveBeenCalledTimes(4);
  });
});
