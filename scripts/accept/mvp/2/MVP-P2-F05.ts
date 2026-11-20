import type { Page } from "@playwright/test";
import type { Step } from "../../lib.ts";

/** MVP-P2-F05#1 and #2: add, toggle, filter and reload on the real app; empty submit shows the error. */
const step: Step = async ({ baseURL, browser }) => {
  const page = await browser.newPage();
  page.setDefaultTimeout(10_000);
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => problems.push(`requestfailed: ${r.url()}`));
  page.on("response", (r) => {
    if (r.status() >= 400) problems.push(`http ${r.status()}: ${r.url()}`);
  });

  const titles = (p: Page) => p.locator("li span").allTextContents();
  const expectTitles = async (n: string, want: string[]) => {
    const got = await titles(page);
    if (JSON.stringify(got) !== JSON.stringify(want)) {
      throw new Error(`${n}: lista ${JSON.stringify(got)}, esperado ${JSON.stringify(want)}`);
    }
  };

  try {
    await page.goto(baseURL, { waitUntil: "load" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "load" });
    await page.getByText("Nenhum todo.").waitFor();

    const field = page.getByLabel("Novo todo");
    await field.fill("Comprar pão");
    await page.getByRole("button", { name: "Adicionar" }).click();
    await field.fill("Pagar conta");
    await field.press("Enter");
    await page.getByText("Pagar conta").waitFor();
    await expectTitles("MVP-P2-F05#1 adicionar", ["Comprar pão", "Pagar conta"]);

    await page.getByRole("checkbox", { name: "Comprar pão" }).check();
    const group = page.getByRole("group", { name: "Filtro" });
    await group.getByRole("button", { name: "Abertos" }).click();
    await expectTitles("MVP-P2-F05#1 abertos", ["Pagar conta"]);
    await group.getByRole("button", { name: "Feitos" }).click();
    await expectTitles("MVP-P2-F05#1 feitos", ["Comprar pão"]);
    await group.getByRole("button", { name: "Todos" }).click();
    await expectTitles("MVP-P2-F05#1 todos", ["Pagar conta", "Comprar pão"]);

    await page.reload({ waitUntil: "load" });
    await expectTitles("MVP-P2-F05#1 recarregar", ["Pagar conta", "Comprar pão"]);
    if (!(await page.getByRole("checkbox", { name: "Comprar pão" }).isChecked())) {
      throw new Error("MVP-P2-F05#1: 'Comprar pão' perdeu a marca ao recarregar");
    }

    await page.getByRole("button", { name: "Adicionar" }).click();
    await page.getByText("Informe um título.").waitFor();
    await expectTitles("MVP-P2-F05#2 vazio", ["Pagar conta", "Comprar pão"]);
    await page.reload({ waitUntil: "load" });
    await expectTitles("MVP-P2-F05#2 recarregar", ["Pagar conta", "Comprar pão"]);

    if (problems.length > 0) throw new Error(`MVP-P2-F05#1: ${problems.join("; ")}`);
  } finally {
    await page.close();
  }
};

export default step;
