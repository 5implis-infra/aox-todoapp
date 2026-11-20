// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { createMemoryRepository } from "../../domain/memory-repository.ts";
import type { Todo } from "../../domain/todo.ts";
import { mountDetailScreen } from "./detail-screen.ts";

afterEach(() => {
  document.body.replaceChildren();
});

const seed: Todo[] = [
  { id: "a", title: "Comprar pão", description: "na padaria", dueDate: "2026-05-01", done: false },
  { id: "b", title: "Pagar conta", description: "", dueDate: null, done: true },
];

function setup(id = "a", answer = true) {
  const container = document.createElement("div");
  document.body.append(container);
  const repository = createMemoryRepository(seed);
  const navigate = vi.fn();
  const confirm = vi.fn((_message: string) => answer);
  const unmount = mountDetailScreen(container, { repository, id, confirm, navigate });
  return { container, repository, navigate, confirm, unmount };
}

const input = (c: HTMLElement, id: string) => c.querySelector(`#${id}`) as HTMLInputElement;
const submit = (c: HTMLElement) => c.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
const button = (c: HTMLElement, text: string) =>
  [...c.querySelectorAll("button")].find((b) => b.textContent === text)!;

it("MVP-P3-F05#1 mostra 'Editar todo' e os campos preenchidos com o todo", () => {
  const { container } = setup();
  expect(container.querySelector("h1")?.textContent).toBe("Editar todo");
  expect(input(container, "detail-title").value).toBe("Comprar pão");
  expect(input(container, "detail-description").value).toBe("na padaria");
  expect(input(container, "detail-due-date").value).toBe("2026-05-01");
});

it("MVP-P3-F05#1 com id inexistente mostra 'Tarefa não encontrada.' e o link Voltar, sem formulário", () => {
  const { container } = setup("zzz");
  expect(container.textContent).toContain("Tarefa não encontrada.");
  expect(container.querySelector("form")).toBeNull();
  expect(container.querySelector("a")?.getAttribute("href")).toBe("#/");
  expect(container.querySelector("a")?.textContent).toBe("Voltar");
});

it("MVP-P3-F05#2 salvar grava as três mudanças e navega uma vez para #/", () => {
  const { container, repository, navigate } = setup();
  input(container, "detail-title").value = "Comprar leite";
  input(container, "detail-description").value = "no mercado";
  input(container, "detail-due-date").value = "2026-06-02";
  submit(container);
  expect(repository.load()[0]).toMatchObject({ title: "Comprar leite", description: "no mercado", dueDate: "2026-06-02" });
  expect(navigate).toHaveBeenCalledTimes(1);
  expect(navigate).toHaveBeenCalledWith("#/");
});

it("MVP-P3-F05#3 título vazio mostra o erro, não grava, não navega e mantém descrição e data", () => {
  const { container, repository, navigate } = setup();
  input(container, "detail-title").value = "   ";
  input(container, "detail-description").value = "outra";
  input(container, "detail-due-date").value = "2026-07-08";
  submit(container);
  expect(container.textContent).toContain("Informe um título.");
  expect(input(container, "detail-description").value).toBe("outra");
  expect(input(container, "detail-due-date").value).toBe("2026-07-08");
  expect(repository.load()).toEqual(seed);
  expect(navigate).not.toHaveBeenCalled();
});

it("MVP-P3-F05#4 excluir cancelado não muda nada e não navega", () => {
  const { container, repository, navigate, confirm } = setup("a", false);
  button(container, "Excluir").click();
  expect(confirm).toHaveBeenCalledTimes(1);
  expect(confirm.mock.calls[0]![0]).toContain("Comprar pão");
  expect(repository.load()).toEqual(seed);
  expect(navigate).not.toHaveBeenCalled();
});

it("MVP-P3-F05#4 excluir confirmado remove só aquele todo e navega para #/", () => {
  const { container, repository, navigate, confirm } = setup("a", true);
  button(container, "Excluir").click();
  expect(confirm).toHaveBeenCalledWith('Excluir "Comprar pão"?');
  expect(repository.load().map((t) => t.id)).toEqual(["b"]);
  expect(navigate).toHaveBeenCalledTimes(1);
  expect(navigate).toHaveBeenCalledWith("#/");
});

it("MVP-P3-F05#5 a desmontagem esvazia o contêiner e gravações posteriores não renderizam", () => {
  const { container, repository, unmount } = setup();
  unmount();
  expect(container.childNodes).toHaveLength(0);
  repository.save([]);
  expect(container.childNodes).toHaveLength(0);
});
