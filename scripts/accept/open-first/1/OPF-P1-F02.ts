import type { Step } from "../../lib.ts";

/** OPF-P1-F02#5: open tasks before done ones on the real app (order, reload, filter). */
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

  const expectTitles = async (n: string, want: string[]) => {
    await page.waitForFunction(
      (w) => JSON.stringify([...document.querySelectorAll("li span")].map((s) => s.textContent)) === JSON.stringify(w),
      want,
    ).catch(() => undefined);
    const got = await page.locator("li span").allTextContents();
    if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${n}: esperado ${JSON.stringify(want)}, veio ${JSON.stringify(got)}`);
  };

  try {
    await page.goto(baseURL, { waitUntil: "load" });
    await page.evaluate(() => localStorage.clear());
    await page.goto(`${baseURL}#/`, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await page.getByText("Nenhum todo.").waitFor();

    const field = page.getByLabel("Novo todo");
    for (const title of ["Comprar pão", "Pagar conta", "Ligar para o banco"]) {
      await field.fill(title);
      await page.getByRole("button", { name: "Adicionar" }).click();
      await page.getByText(title).waitFor();
    }
    await page.getByRole("checkbox", { name: "Pagar conta" }).check();
    const all = ["Comprar pão", "Ligar para o banco", "Pagar conta"];
    await expectTitles("OPF-P1-F02#5 marcar", all);

    await page.reload({ waitUntil: "load" });
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectTitles("OPF-P1-F02#5 recarregar", all);
    if (!(await page.getByRole("checkbox", { name: "Pagar conta" }).isChecked())) {
      throw new Error("OPF-P1-F02#5: 'Pagar conta' perdeu a marca ao recarregar");
    }

    const group = page.getByRole("group", { name: "Filtro" });
    await group.getByRole("button", { name: "Abertos" }).click();
    await expectTitles("OPF-P1-F02#5 abertos", ["Comprar pão", "Ligar para o banco"]);
    await group.getByRole("button", { name: "Feitos" }).click();
    await expectTitles("OPF-P1-F02#5 feitos", ["Pagar conta"]);
    await group.getByRole("button", { name: "Todos" }).click();
    await expectTitles("OPF-P1-F02#5 todos", all);

    if (problems.length > 0) throw new Error(`OPF-P1-F02#5: ${problems.join("; ")}`);
  } finally {
    await page.close();
  }
};

export default step;
