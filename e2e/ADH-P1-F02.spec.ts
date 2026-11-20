import { expect, test, type Page } from "@playwright/test";

function collectProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => problems.push(`requestfailed: ${r.url()}`));
  page.on("response", (r) => {
    if (r.status() >= 400) problems.push(`http ${r.status()}: ${r.url()}`);
  });
  return problems;
}

async function openEmptyList(page: Page): Promise<void> {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.goto("/#/");
  await page.reload();
  await expect(page.getByText("Nenhum todo.")).toBeVisible();
}

test("@ADH-P1-F02 ADH-P1-F02#1 list screen shows the empty field with the placeholder", async ({ page }) => {
  const problems = collectProblems(page);
  await openEmptyList(page);
  const field = page.getByLabel("Novo todo");
  await expect(field).toBeVisible();
  await expect(field).toHaveValue("");
  await expect(field).toHaveAttribute("placeholder", "Nova tarefa");
  expect(problems).toEqual([]);
});

test("@ADH-P1-F02 ADH-P1-F02#2 adding a todo lists it and keeps label and placeholder", async ({ page }) => {
  const problems = collectProblems(page);
  await openEmptyList(page);
  const field = page.getByLabel("Novo todo");
  await field.fill("Comprar pão");
  await page.getByRole("button", { name: "Adicionar" }).click();
  await expect(page.getByRole("checkbox", { name: "Comprar pão" })).toBeVisible();
  await expect(field).toHaveValue("");
  await expect(field).toHaveAttribute("placeholder", "Nova tarefa");
  expect(problems).toEqual([]);
});
