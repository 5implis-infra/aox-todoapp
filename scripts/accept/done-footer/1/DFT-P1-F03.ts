import type { Step } from "../../lib.ts";

/** DFT-P1-F03#4 and #5: the "N feitas de M" footer in the list on the real app (add, toggle, reload, delete, clear done). */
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

  const footer = page.getByRole("contentinfo");
  const expectFooter = async (n: string, want: string) => {
    try {
      await footer.filter({ hasText: want }).waitFor();
      const got = await footer.textContent();
      if (got !== want) throw new Error(`rodape ${JSON.stringify(got)}`);
    } catch (e) {
      throw new Error(`${n}: esperado ${JSON.stringify(want)} (${(e as Error).message})`);
    }
  };
  const expectNoFooter = async (n: string) => {
    try {
      await footer.waitFor({ state: "detached" });
    } catch (e) {
      throw new Error(`${n}: esperado sem rodape (${(e as Error).message})`);
    }
  };

  try {
    await page.goto(baseURL, { waitUntil: "load" });
    await page.evaluate(() => localStorage.clear());
    await page.goto(`${baseURL}#/`, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await page.getByText("Nenhum todo.").waitFor();
    await expectNoFooter("DFT-P1-F03#4 vazio");

    const field = page.getByLabel("Novo todo");
    for (const title of ["Comprar pão", "Pagar conta", "Ligar para o banco"]) {
      await field.fill(title);
      await page.getByRole("button", { name: "Adicionar" }).click();
      await page.getByRole("checkbox", { name: title }).waitFor();
    }
    await expectFooter("DFT-P1-F03#4 adicionadas", "0 feitas de 3");

    await page.getByRole("checkbox", { name: "Pagar conta" }).check();
    await expectFooter("DFT-P1-F03#4 marcada", "1 feita de 3");
    await page.reload({ waitUntil: "load" });
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectFooter("DFT-P1-F03#4 recarregada", "1 feita de 3");

    // #5: excluir "Comprar pão" no detalhe
    await page.getByRole("link", { name: "Abrir Comprar pão", exact: true }).click();
    await page.getByLabel("Título").waitFor();
    page.on("dialog", (d) => void d.accept());
    await page.getByRole("button", { name: "Excluir" }).click();
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectFooter("DFT-P1-F03#5 excluida", "1 feita de 2");

    await page.getByRole("checkbox", { name: "Ligar para o banco" }).check();
    await expectFooter("DFT-P1-F03#5 marcada", "2 feitas de 2");

    await page.getByRole("button", { name: "Limpar feitas" }).click();
    await page.getByText("Nenhum todo.").waitFor();
    await expectNoFooter("DFT-P1-F03#5 limpa");
    await page.reload({ waitUntil: "load" });
    await page.getByText("Nenhum todo.").waitFor();
    await expectNoFooter("DFT-P1-F03#5 recarregada");

    if (problems.length > 0) throw new Error(`DFT-P1-F03: ${problems.join("; ")}`);
  } finally {
    await page.close();
  }
};

export default step;
