import type { Step } from "../../lib.ts";

/** CLF-P1-F02#4: the "Limpar filtro" link on the real app (filter Feitos, clear, back to Todos). */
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

  try {
    await page.goto(baseURL, { waitUntil: "load" });
    await page.evaluate(() => localStorage.clear());
    await page.goto(`${baseURL}#/`, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await page.getByText("Nenhum todo.").waitFor();

    const field = page.getByLabel("Novo todo");
    for (const title of ["Comprar pão", "Pagar conta"]) {
      await field.fill(title);
      await page.getByRole("button", { name: "Adicionar" }).click();
      await page.getByRole("checkbox", { name: title }).waitFor();
    }
    await page.getByRole("checkbox", { name: "Pagar conta" }).check();

    const link = page.getByRole("link", { name: "Limpar filtro" });
    const group = page.getByRole("group", { name: "Filtro" });
    if ((await link.count()) !== 0) throw new Error("CLF-P1-F02#4: link presente sem filtro");

    await group.getByRole("button", { name: "Feitos" }).click();
    await link.waitFor();
    await page.getByRole("checkbox", { name: "Comprar pão" }).waitFor({ state: "detached" });
    await page.getByRole("checkbox", { name: "Pagar conta" }).waitFor();

    await link.click();
    await link.waitFor({ state: "detached" });
    await page.getByRole("checkbox", { name: "Comprar pão" }).waitFor();
    await page.getByRole("checkbox", { name: "Pagar conta" }).waitFor();
    const pressed = await group.getByRole("button", { name: "Todos" }).getAttribute("aria-pressed");
    if (pressed !== "true") throw new Error(`CLF-P1-F02#4: Todos aria-pressed=${pressed}`);
    if (!/#\/$/.test(page.url())) throw new Error(`CLF-P1-F02#4: url ${page.url()}`);

    if (problems.length > 0) throw new Error(`CLF-P1-F02: ${problems.join("; ")}`);
  } finally {
    await page.close();
  }
};

export default step;
