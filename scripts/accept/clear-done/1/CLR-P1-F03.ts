import type { Step } from "../../lib.ts";

/** CLR-P1-F03#6: "Limpar feitas" on the real app (disabled, refuse, accept, reload). */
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

  const dialogs: string[] = [];
  let answer = false;
  page.on("dialog", (d) => {
    dialogs.push(d.message());
    void (answer ? d.accept() : d.dismiss());
  });

  const clear = () => page.getByRole("button", { name: "Limpar feitas" });
  const expectTitles = async (n: string, want: string[]) => {
    await page.getByRole("checkbox").first().waitFor().catch(() => undefined);
    const got = await page.locator("li span").allTextContents();
    if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${n}: esperado ${JSON.stringify(want)}, veio ${JSON.stringify(got)}`);
  };

  try {
    await page.goto(baseURL, { waitUntil: "load" });
    await page.evaluate(() => localStorage.clear());
    await page.goto(`${baseURL}#/`, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await page.getByText("Nenhum todo.").waitFor();
    if (!(await clear().isDisabled())) throw new Error("CLR-P1-F03#6: botão deveria começar desabilitado");

    const field = page.getByLabel("Novo todo");
    for (const title of ["Comprar pão", "Pagar conta", "Ligar para o banco"]) {
      await field.fill(title);
      await page.getByRole("button", { name: "Adicionar" }).click();
      await page.getByText(title).waitFor();
    }
    await page.getByRole("checkbox", { name: "Comprar pão" }).check();
    await page.getByRole("checkbox", { name: "Pagar conta" }).check();
    await page.waitForFunction(() => document.querySelectorAll("li.done").length === 2);
    if (!(await clear().isEnabled())) throw new Error("CLR-P1-F03#6: botão deveria estar habilitado com 2 feitas");

    answer = false;
    await clear().click();
    if (dialogs.length !== 1 || dialogs[0] !== "Excluir 2 tarefas feitas?") throw new Error(`CLR-P1-F03#6: mensagem ${JSON.stringify(dialogs)}`);
    await expectTitles("CLR-P1-F03#6 recusado", ["Ligar para o banco", "Comprar pão", "Pagar conta"]);

    answer = true;
    await clear().click();
    await page.waitForFunction(() => document.querySelectorAll("li").length === 1);
    const calls: number = dialogs.length;
    if (calls !== 2) throw new Error(`CLR-P1-F03#6: confirm chamado ${calls} vezes`);
    await expectTitles("CLR-P1-F03#6 aceito", ["Ligar para o banco"]);

    await page.reload({ waitUntil: "load" });
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectTitles("CLR-P1-F03#6 recarregado", ["Ligar para o banco"]);
    if (!(await clear().isDisabled())) throw new Error("CLR-P1-F03#6: botão deveria estar desabilitado após recarregar");

    if (problems.length > 0) throw new Error(`CLR-P1-F03: ${problems.join("; ")}`);
  } finally {
    await page.close();
  }
};

export default step;
