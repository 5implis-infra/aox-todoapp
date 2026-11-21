// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { createMemoryRepository } from "../../domain/memory-repository.ts";
import type { Todo } from "../../domain/todo.ts";
import { mountListScreen } from "./list-screen.ts";

afterEach(() => {
  document.body.replaceChildren();
});

const seed = [{ id: "a", title: "Comprar pão", done: false } as Todo];

function setup() {
  const container = document.createElement("div");
  document.body.append(container);
  let n = 0;
  const unmount = mountListScreen(container, {
    repository: createMemoryRepository(seed),
    newId: () => `id-${++n}`,
    confirm: () => true,
  });
  return { container, unmount };
}

function titles(c: HTMLElement): string[] {
  return [...c.querySelectorAll("li span")].map((s) => s.textContent ?? "");
}

function pressed(c: HTMLElement): string[] {
  return [...c.querySelectorAll("[role=group] button")]
    .filter((b) => b.getAttribute("aria-pressed") === "true")
    .map((b) => b.textContent ?? "");
}

it("MVP-P2-F05#3 monta formulário, barra de filtro e os todos do repositório", () => {
  const { container } = setup();
  expect(container.querySelector("form input[type=text]")).not.toBeNull();
  expect(container.querySelectorAll("[role=group] button")).toHaveLength(3);
  expect(titles(container)).toEqual(["Comprar pão"]);
});

it("MVP-P2-F05#3 adicionar, alternar e filtrar atualizam lista e barra sem recriar o campo", () => {
  const { container } = setup();
  const input = container.querySelector("input[type=text]") as HTMLInputElement;
  input.value = "Pagar conta";
  container.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
  expect(titles(container)).toEqual(["Comprar pão", "Pagar conta"]);
  expect(container.querySelector("input[type=text]")).toBe(input);

  (container.querySelectorAll("li input[type=checkbox]")[0] as HTMLInputElement).click();
  expect(container.querySelectorAll("li.done")).toHaveLength(1);

  const buttons = [...container.querySelectorAll<HTMLButtonElement>("[role=group] button")];
  buttons.find((b) => b.textContent === "Active")!.click();
  expect(titles(container)).toEqual(["Pagar conta"]);
  expect(pressed(container)).toEqual(["Active"]);
  expect(container.querySelector("input[type=text]")).toBe(input);
});

it("MVP-P2-F05#3 título vazio mostra o erro e não acrescenta todo", () => {
  const { container } = setup();
  container.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
  expect(container.querySelector("[role=alert]")?.textContent).toBe("Informe um título.");
  expect(titles(container)).toEqual(["Comprar pão"]);
});

it("MVP-P2-F05#3 a desmontagem deixa o contêiner vazio", () => {
  const { container, unmount } = setup();
  unmount();
  expect(container.childElementCount).toBe(0);
});

function counterText(c: HTMLElement): string | null {
  return c.querySelector("header [role=status]")?.textContent ?? null;
}

function mountWith(todos: Todo[]) {
  const container = document.createElement("div");
  document.body.append(container);
  let n = 0;
  mountListScreen(container, { repository: createMemoryRepository(todos), newId: () => `id-${++n}`, confirm: () => true });
  return container;
}

it("CNT-P1-F03#3 o cabeçalho tem o h1 e o contador, e o contador acompanha add, toggle e filtro sem recriar o campo", () => {
  const container = mountWith([
    { id: "a", title: "A", done: false } as Todo,
    { id: "b", title: "B", done: false } as Todo,
    { id: "c", title: "C", done: true } as Todo,
  ]);
  const header = container.querySelector("header")!;
  expect(header.querySelector("h1")?.textContent).toBe("Todo app");
  expect(container.querySelectorAll("h1")).toHaveLength(1);
  expect(counterText(container)).toBe("2 abertas");
  const input = container.querySelector("input[type=text]") as HTMLInputElement;

  input.value = "D";
  container.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
  expect(counterText(container)).toBe("3 abertas");
  expect(container.querySelector("input[type=text]")).toBe(input);

  (container.querySelectorAll("li input[type=checkbox]")[0] as HTMLInputElement).click();
  expect(counterText(container)).toBe("2 abertas");
  expect(container.querySelector("input[type=text]")).toBe(input);

  [...container.querySelectorAll<HTMLButtonElement>("[role=group] button")].find((b) => b.textContent === "Completed")!.click();
  expect(counterText(container)).toBe("2 abertas");
  expect(container.querySelector("input[type=text]")).toBe(input);
});

it("CNT-P1-F03#3 com o repositório vazio mostra 0 abertas", () => {
  expect(counterText(mountWith([]))).toBe("0 abertas");
});

function mountClear(todos: Todo[], answer: boolean) {
  const container = document.createElement("div");
  document.body.append(container);
  const repository = createMemoryRepository(todos);
  const confirm = vi.fn(() => answer);
  mountListScreen(container, { repository, newId: () => "n", confirm });
  const button = () => [...container.querySelectorAll("button")].find((b) => b.textContent === "Limpar feitas") as HTMLButtonElement;
  return { container, repository, confirm, button };
}

const A: Todo = { id: "a", title: "A", description: "", dueDate: null, done: false };
const B: Todo = { id: "b", title: "B", description: "", dueDate: null, done: true };
const C: Todo = { id: "c", title: "C", description: "", dueDate: null, done: true };

it("CLR-P1-F03#4 o botão fica desabilitado com o repositório vazio e só com abertos", () => {
  expect(mountClear([], true).button().disabled).toBe(true);
  expect(mountClear([A], true).button().disabled).toBe(true);
  const { container, button } = mountClear([A, B, C], true);
  expect(button().disabled).toBe(false);
  expect(container.querySelector("[role=group] button")?.textContent).not.toBe("Limpar feitas");
  expect(container.querySelectorAll("[role=group] button")).toHaveLength(3);
});

it("CLR-P1-F03#4 recusar o confirm não exclui nada", () => {
  const { container, repository, confirm, button } = mountClear([A, B, C], false);
  button().click();
  expect(confirm).toHaveBeenCalledTimes(1);
  expect(confirm).toHaveBeenCalledWith("Excluir 2 tarefas feitas?");
  expect(repository.load()).toEqual([A, B, C]);
  expect(titles(container)).toEqual(["A", "B", "C"]);
});

it("CLR-P1-F03#4 aceitar o confirm deixa só a aberta, atualiza o contador e desabilita o botão sem recriar o campo", () => {
  const { container, repository, button } = mountClear([A, B, C], true);
  const input = container.querySelector("input[type=text]");
  button().click();
  expect(repository.load()).toEqual([A]);
  expect(titles(container)).toEqual(["A"]);
  expect(counterText(container)).toBe("1 aberta");
  expect(button().disabled).toBe(true);
  expect(container.querySelector("input[type=text]")).toBe(input);
});

it("CLR-P1-F03#5 com o filtro Active e uma só feita, pergunta no singular, exclui e mantém o filtro", () => {
  const { container, repository, confirm, button } = mountClear([A, B], true);
  [...container.querySelectorAll<HTMLButtonElement>("[role=group] button")].find((b) => b.textContent === "Active")!.click();
  button().click();
  expect(confirm).toHaveBeenCalledWith("Excluir 1 tarefa feita?");
  expect(repository.load()).toEqual([A]);
  expect(pressed(container)).toEqual(["Active"]);
});

it("OPF-P1-F02#4 a tela mostra abertas antes das feitas, reordena ao marcar e respeita o filtro", () => {
  const container = document.createElement("div");
  document.body.append(container);
  let n = 0;
  mountListScreen(container, {
    repository: createMemoryRepository([
      { id: "a", title: "A", done: false } as Todo,
      { id: "b", title: "B", done: true } as Todo,
      { id: "c", title: "C", done: false } as Todo,
    ]),
    newId: () => `id-${++n}`,
    confirm: () => true,
  });
  const input = container.querySelector("input[type=text]");
  expect(titles(container)).toEqual(["A", "C", "B"]);
  expect(container.querySelector("li:last-child")?.classList.contains("done")).toBe(true);
  (container.querySelectorAll("li input[type=checkbox]")[0] as HTMLInputElement).click();
  expect(titles(container)).toEqual(["C", "A", "B"]);
  const buttons = [...container.querySelectorAll<HTMLButtonElement>("[role=group] button")];
  buttons.find((b) => b.textContent === "Active")!.click();
  expect(titles(container)).toEqual(["C"]);
  buttons.find((b) => b.textContent === "Completed")!.click();
  expect(titles(container)).toEqual(["A", "B"]);
  expect(container.querySelector("input[type=text]")).toBe(input);
});

it("DFT-P1-F03#3 o rodapé nasce com o primeiro todo, acompanha as mudanças, ignora o filtro e some sem recriar o campo", () => {
  const container = document.createElement("div");
  document.body.append(container);
  let n = 0;
  mountListScreen(container, {
    repository: createMemoryRepository([]),
    newId: () => `id-${++n}`,
    confirm: () => true,
  });
  const footers = () => container.querySelectorAll("footer");
  const footerText = () => {
    expect(footers()).toHaveLength(1);
    return footers()[0]!.textContent;
  };
  const input = container.querySelector("input[type=text]") as HTMLInputElement;
  const form = container.querySelector("form") as HTMLFormElement;
  expect(footers()).toHaveLength(0);
  for (const title of ["Um", "Dois", "Três"]) {
    input.value = title;
    form.requestSubmit();
    expect(container.querySelector("input[type=text]")).toBe(input);
  }
  expect(footerText()).toBe("0 feitas de 3");
  const clear = () => [...container.querySelectorAll("button")].find((b) => b.textContent === "Limpar feitas") as HTMLButtonElement;
  expect(footers()[0]!.previousElementSibling).toBe(clear());
  expect(container.querySelector("footer")!.parentElement).toBe(clear().parentElement);
  (container.querySelectorAll("li input[type=checkbox]")[1] as HTMLInputElement).click();
  expect(footerText()).toBe("1 feita de 3");
  [...container.querySelectorAll<HTMLButtonElement>("[role=group] button")].find((b) => b.textContent === "Completed")!.click();
  expect(footerText()).toBe("1 feita de 3");
  clear().click();
  expect(footerText()).toBe("0 feitas de 2");
  expect(container.querySelector("input[type=text]")).toBe(input);
  expect(container.querySelectorAll("[role=status]")).toHaveLength(1);
  expect(container.querySelector("[role=status]")!.closest("header")).not.toBeNull();
});

function mountTitle(todos: Todo[]) {
  document.title = "";
  const container = document.createElement("div");
  document.body.append(container);
  let n = 0;
  const unmount = mountListScreen(container, {
    repository: createMemoryRepository(todos),
    newId: () => `id-${++n}`,
    confirm: () => true,
  });
  const add = (title: string) => {
    const input = container.querySelector("input[type=text]") as HTMLInputElement;
    input.value = title;
    container.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
  };
  const toggle = (title: string) => {
    const li = [...container.querySelectorAll("li")].find((l) => l.querySelector("span")?.textContent === title)!;
    (li.querySelector("input[type=checkbox]") as HTMLInputElement).click();
  };
  return { container, unmount, add, toggle };
}

it("OTI-P1-F02#1 o título da página acompanha adicionar e alternar, sem recriar o campo", () => {
  const { container, add, toggle } = mountTitle([]);
  const input = container.querySelector("input[type=text]");
  expect(document.title).toBe("Todo app");
  for (const t of ["Um", "Dois", "Três"]) add(t);
  expect(document.title).toBe("Todo app (3)");
  toggle("Dois");
  expect(document.title).toBe("Todo app (2)");
  toggle("Dois");
  expect(document.title).toBe("Todo app (3)");
  add("");
  expect(document.title).toBe("Todo app (3)");
  expect(container.querySelector("input[type=text]")).toBe(input);
});

it("OTI-P1-F02#2 o título ignora o filtro, mantém-se após limpar feitas e volta a Todo app ao desmontar", () => {
  const m = mountTitle([A, B, { ...C, done: false }]);
  const group = (name: string) =>
    [...m.container.querySelectorAll<HTMLButtonElement>("[role=group] button")].find((b) => b.textContent === name)!;
  expect(document.title).toBe("Todo app (2)");
  for (const name of ["Active", "Completed", "All"]) {
    group(name).click();
    expect(document.title).toBe("Todo app (2)");
  }
  [...m.container.querySelectorAll("button")].find((b) => b.textContent === "Limpar feitas")!.click();
  expect(document.title).toBe("Todo app (2)");
  m.toggle("A");
  m.toggle("C");
  expect(document.title).toBe("Todo app");
  m.toggle("A");
  expect(document.title).toBe("Todo app (1)");
  m.unmount();
  expect(document.title).toBe("Todo app");
});

function mountFilterLink(save?: () => void) {
  const repo = createMemoryRepository([
    { id: "a", title: "A", done: false } as Todo,
    { id: "b", title: "B", done: true } as Todo,
  ]);
  if (save) {
    const orig = repo.save.bind(repo);
    repo.save = ((...args: Parameters<typeof orig>) => {
      save();
      return orig(...args);
    }) as typeof repo.save;
  }
  const container = document.createElement("div");
  document.body.append(container);
  mountListScreen(container, { repository: repo, newId: () => "x", confirm: () => true });
  const link = () => [...container.querySelectorAll("a")].find((a) => a.textContent === "Limpar filtro") ?? null;
  const pick = (name: string) =>
    [...container.querySelectorAll<HTMLButtonElement>("[role=group] button")].find((b) => b.textContent === name)!.click();
  return { container, link, pick };
}

it("CLF-P1-F02#1 o link aparece só com filtro ativo e volta o filtro para All", () => {
  const m = mountFilterLink();
  expect(m.link()).toBeNull();
  for (const [name, want] of [
    ["Completed", ["B"]],
    ["Active", ["A"]],
  ] as const) {
    m.pick(name);
    expect(titles(m.container)).toEqual(want);
    expect(m.link()).not.toBeNull();
    m.link()!.click();
    expect(pressed(m.container)).toEqual(["All"]);
    expect(titles(m.container).sort()).toEqual(["A", "B"]);
    expect(m.link()).toBeNull();
  }
});

it("CLF-P1-F02#2 o link fica fora do grupo, sobrevive ao alternar e não mexe no campo, na URL nem no repositório", () => {
  const save = vi.fn();
  const m = mountFilterLink(save);
  m.pick("Completed");
  expect(m.link()!.closest("[role=group]")).toBeNull();
  expect(m.container.querySelectorAll("[role=group] button")).toHaveLength(3);
  const li = [...m.container.querySelectorAll("li")].find((l) => l.querySelector("span")?.textContent === "B")!;
  const input = m.container.querySelector("input[type=text]") as HTMLInputElement;
  input.value = "rascunho";
  const hash = location.hash;
  (li.querySelector("input[type=checkbox]") as HTMLInputElement).click();
  expect(m.link()).not.toBeNull();
  save.mockClear();
  m.link()!.click();
  expect(m.container.querySelector("input[type=text]")).toBe(input);
  expect(input.value).toBe("rascunho");
  expect(location.hash).toBe(hash);
  expect(save).not.toHaveBeenCalled();
});
