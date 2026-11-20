import type { Step } from "../../lib.ts";

/** OTI-P1-F02#4 and #5: the page title "Todo app (N)" on the real app (add, toggle, reload, detail, delete). */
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

  const expectTitle = async (n: string, want: string) => {
    try {
      await page.waitForFunction((t) => document.title === t, want, { timeout: 5_000 });
      const got = await page.title();
      if (got !== want) throw new Error(`titulo ${JSON.stringify(got)}`);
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
    await expectTitle("OTI-P1-F02#4 vazio", "Todo app");

    const field = page.getByLabel("Novo todo");
    for (const title of ["Comprar pão", "Pagar conta"]) {
      await field.fill(title);
      await page.getByRole("button", { name: "Adicionar" }).click();
      await page.getByRole("checkbox", { name: title }).waitFor();
    }
    await expectTitle("OTI-P1-F02#4 adicionadas", "Todo app (2)");

    await page.getByRole("checkbox", { name: "Pagar conta" }).check();
    await expectTitle("OTI-P1-F02#4 marcada", "Todo app (1)");
    await page.reload({ waitUntil: "load" });
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectTitle("OTI-P1-F02#4 recarregada", "Todo app (1)");

    await page.getByRole("checkbox", { name: "Comprar pão" }).check();
    await expectTitle("OTI-P1-F02#4 todas feitas", "Todo app");

    // #5: detalhe e excluir
    await field.fill("Ligar para o banco");
    await page.getByRole("button", { name: "Adicionar" }).click();
    await page.getByRole("checkbox", { name: "Ligar para o banco" }).waitFor();
    await expectTitle("OTI-P1-F02#5 adicionada", "Todo app (1)");

    await page.getByRole("link", { name: "Abrir Ligar para o banco", exact: true }).click();
    await page.getByLabel("Título").waitFor();
    await expectTitle("OTI-P1-F02#5 detalhe", "Todo app");
    page.on("dialog", (d) => void d.accept());
    await page.getByRole("button", { name: "Excluir" }).click();
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectTitle("OTI-P1-F02#5 excluida", "Todo app");

    if (problems.length > 0) throw new Error(`OTI-P1-F02: ${problems.join("; ")}`);
  } finally {
    await page.close();
  }
};

export default step;
