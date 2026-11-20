// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { createMemoryRepository } from "../domain/memory-repository.ts";
import type { Todo } from "../domain/todo.ts";
import { startRouter } from "./router.ts";

afterEach(() => {
  document.body.replaceChildren();
});

const seed: Todo[] = [
  { id: "a", title: "Comprar pão", description: "", dueDate: null, done: false },
  { id: "b", title: "Pagar conta", description: "", dueDate: null, done: false },
];

function setup(hash = "") {
  const container = document.createElement("div");
  document.body.append(container);
  const location = { hash };
  const target = new EventTarget();
  const stop = startRouter(container, {
    repository: createMemoryRepository(seed),
    newId: () => "new",
    confirm: () => true,
    location,
    target,
  });
  const go = (h: string) => {
    location.hash = h;
    target.dispatchEvent(new Event("hashchange"));
  };
  return { container, location, target, stop, go };
}

const h1s = (c: HTMLElement) => [...c.querySelectorAll("h1")].map((h) => h.textContent);

it("MVP-P3-F06#3 com o hash vazio monta a lista", () => {
  const { container } = setup("");
  expect(h1s(container)).toEqual(["Todo app"]);
});

it("MVP-P3-F06#3 trocar para #/todo/<id> monta o detalhe daquele todo e tira a lista", () => {
  const { container, go } = setup("");
  go("#/todo/b");
  expect(h1s(container)).toEqual(["Editar todo"]);
  expect((container.querySelector("#detail-title") as HTMLInputElement).value).toBe("Pagar conta");
  go("#/");
  expect(h1s(container)).toEqual(["Todo app"]);
});

it("MVP-P3-F06#3 #/todo/inexistente mostra 'Tarefa não encontrada.'", () => {
  const { container } = setup("#/todo/zzz");
  expect(container.textContent).toContain("Tarefa não encontrada.");
});

it("MVP-P3-F06#3 #/xyz mostra a lista", () => {
  const { container } = setup("#/xyz");
  expect(h1s(container)).toEqual(["Todo app"]);
});

it("MVP-P3-F06#3 o navigate da tela de detalhe troca o hash", () => {
  const { container, location } = setup("#/todo/a");
  const back = [...container.querySelectorAll("a")].find((a) => a.textContent === "Voltar");
  expect(back).toBeTruthy();
  const save = [...container.querySelectorAll("button")].find((b) => b.textContent === "Salvar")!;
  save.closest("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
  expect(location.hash).toBe("#/");
});

it("MVP-P3-F06#3 a parada remove o ouvinte e deixa o contêiner vazio", () => {
  const { container, go, stop } = setup("");
  stop();
  expect(container.childNodes.length).toBe(0);
  go("#/todo/a");
  expect(container.childNodes.length).toBe(0);
});

it("CLR-P1-F03#5 o confirm do RouterDeps chega à lista: recusar não exclui nada", () => {
  const container = document.createElement("div");
  document.body.append(container);
  const repository = createMemoryRepository([{ ...seed[0]!, done: true }, seed[1]!]);
  const confirm = vi.fn(() => false);
  startRouter(container, { repository, newId: () => "new", confirm, location: { hash: "" }, target: new EventTarget() });
  const clear = [...container.querySelectorAll("button")].find((b) => b.textContent === "Limpar feitas")!;
  clear.click();
  expect(confirm).toHaveBeenCalledTimes(1);
  expect(confirm).toHaveBeenCalledWith("Excluir 1 tarefa feita?");
  expect(repository.load()).toHaveLength(2);
});
