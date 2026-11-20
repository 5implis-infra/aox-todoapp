// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import type { Todo } from "../../domain/todo.ts";
import { hrefFor } from "../../router/routes.ts";
import { renderTodoItems } from "./todo-items.ts";

afterEach(() => {
  document.body.replaceChildren();
});

function mount(todos: Todo[], onToggle: (id: string) => void = () => {}) {
  const el = renderTodoItems({ todos, onToggle });
  document.body.append(el);
  return el;
}

const a = { id: "a", title: "Comprar pão", done: false } as Todo;
const b = { id: "b", title: "Pagar conta", done: true } as Todo;

it("MVP-P2-F03#1 dois todos viram dois itens na ordem, com caixa nomeada pelo título e marca de feito", () => {
  const el = mount([a, b]);
  expect(el.tagName).toBe("UL");
  const items = [...el.querySelectorAll("li")];
  expect(items).toHaveLength(2);
  const boxes = items.map((li) => li.querySelector("input[type=checkbox]") as HTMLInputElement);
  expect(items.map((li) => li.querySelector("label")?.textContent)).toEqual(["Comprar pão", "Pagar conta"]);
  expect(boxes.map((x) => x.checked)).toEqual([false, true]);
  expect(items[0]!.classList.contains("done")).toBe(false);
  expect(items[1]!.classList.contains("done")).toBe(true);
  expect(items[1]!.dataset.done).toBe("true");
});

it("MVP-P2-F03#2 clicar na caixa chama onToggle uma vez com o id", () => {
  const onToggle = vi.fn();
  const el = mount([a, b], onToggle);
  (el.querySelectorAll("input")[1] as HTMLInputElement).click();
  expect(onToggle).toHaveBeenCalledTimes(1);
  expect(onToggle).toHaveBeenCalledWith("b");
});

it("MVP-P2-F03#3 lista vazia mostra 'Nenhum todo.' e nenhum item", () => {
  const el = mount([]);
  expect(el.textContent).toBe("Nenhum todo.");
  expect(document.querySelectorAll("li, ul")).toHaveLength(0);
});

it("MVP-P2-F03#4 título com marcação aparece como texto e não cria img", () => {
  const evil = "<img src=x onerror=alert(1)>";
  const el = mount([{ id: "x", title: evil, done: false } as Todo]);
  expect(el.querySelector("li label")?.textContent).toBe(evil);
  expect(document.querySelectorAll("img")).toHaveLength(0);
});

it("MVP-P3-F04#1 cada todo ganha link Abrir com nome acessível e href do detalhe", () => {
  const t = { id: "a/b c", title: "Comprar pão", done: false } as Todo;
  const el = mount([t, b]);
  const links = [...el.querySelectorAll("li a")] as HTMLAnchorElement[];
  expect(links).toHaveLength(2);
  expect(links.map((l) => l.textContent)).toEqual(["Abrir", "Abrir"]);
  expect(links.map((l) => l.getAttribute("aria-label"))).toEqual(["Abrir Comprar pão", "Abrir Pagar conta"]);
  expect(links.map((l) => l.getAttribute("href"))).toEqual([
    hrefFor({ name: "detail", id: "a/b c" }),
    hrefFor({ name: "detail", id: "b" }),
  ]);
  expect(links[0]!.getAttribute("href")).toBe("#/todo/a%2Fb%20c");
});

it("MVP-P3-F04#2 li mantém um único span com o título, caixa nomeada e link não aciona onToggle", () => {
  const onToggle = vi.fn();
  const el = mount([a, b], onToggle);
  for (const [i, t] of [a, b].entries()) {
    const li = el.querySelectorAll("li")[i]!;
    expect(li.querySelectorAll("span")).toHaveLength(1);
    expect(li.querySelector("span")?.textContent).toBe(t.title);
    expect(li.querySelector("label")?.textContent).toBe(t.title);
  }
  (el.querySelector("li a") as HTMLAnchorElement).click();
  expect(onToggle).not.toHaveBeenCalled();
});
