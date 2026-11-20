import type { Step } from "../../lib.ts";

/** CNT-P1-F03#4 and #5: the open counter in the list header on the real app (add, toggle, reload, delete). */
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

  const expectCounter = async (n: string, want: string) => {
    try {
      await page.getByRole("status").filter({ hasText: want }).waitFor();
      const got = await page.getByRole("status").textContent();
      if (got !== want) throw new Error(`contador ${JSON.stringify(got)}`);
    } catch (e) {
      throw new Error(`${n}: esperado ${JSON.stringify(want)} (${(e as Error).message})`);
    }
  };

  try {
    await page.goto(baseURL, { waitUntil: "load" });
    await page.evaluate(() => localStorage.clear());
    await page.goto(`${baseURL}#/`, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await page.getByText("Nenhum todo.").waitFor();
    await expectCounter("CNT-P1-F03#4 vazio", "0 abertas");

    const field = page.getByLabel("Novo todo");
    await field.fill("Comprar pão");
    await page.getByRole("button", { name: "Adicionar" }).click();
    await field.fill("Pagar conta");
    await field.press("Enter");
    await page.getByText("Pagar conta").waitFor();
    await expectCounter("CNT-P1-F03#4 adicionadas", "2 abertas");

    await page.getByRole("checkbox", { name: "Comprar pão" }).check();
    await expectCounter("CNT-P1-F03#4 marcada", "1 aberta");
    await page.reload({ waitUntil: "load" });
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectCounter("CNT-P1-F03#4 recarregada", "1 aberta");

    // #5: excluir "Pagar conta" no detalhe
    await page.getByRole("link", { name: "Abrir Pagar conta", exact: true }).click();
    await page.getByLabel("Título").waitFor();
    page.on("dialog", (d) => void d.accept());
    await page.getByRole("button", { name: "Excluir" }).click();
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectCounter("CNT-P1-F03#5 excluída", "0 abertas");

    await page.getByRole("checkbox", { name: "Comprar pão" }).uncheck();
    await expectCounter("CNT-P1-F03#5 desmarcada", "1 aberta");

    if (problems.length > 0) throw new Error(`CNT-P1-F03: ${problems.join("; ")}`);
  } finally {
    await page.close();
  }
};

export default step;
