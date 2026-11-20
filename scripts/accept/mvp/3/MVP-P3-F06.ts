import type { Page } from "@playwright/test";
import type { Step } from "../../lib.ts";

/** MVP-P3-F06#1 and #2: list -> detail -> edit -> save, back, and delete with confirm() on the real app. */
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
  const expectHash = async (n: string, re: RegExp) => {
    await page.waitForFunction((src) => new RegExp(src).test(location.hash), re.source);
    void n;
  };
  const expectValues = async (n: string, want: [string, string, string]) => {
    const got = [
      await page.getByLabel("Título").inputValue(),
      await page.getByLabel("Descrição").inputValue(),
      await page.getByLabel("Data limite").inputValue(),
    ];
    if (JSON.stringify(got) !== JSON.stringify(want)) {
      throw new Error(`${n}: campos ${JSON.stringify(got)}, esperado ${JSON.stringify(want)}`);
    }
  };

  try {
    await page.goto(baseURL, { waitUntil: "load" });
    await page.evaluate(() => localStorage.clear());
    await page.goto(`${baseURL}#/`, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await page.getByText("Nenhum todo.").waitFor();

    const field = page.getByLabel("Novo todo");
    await field.fill("Comprar pão");
    await page.getByRole("button", { name: "Adicionar" }).click();
    await field.fill("Pagar conta");
    await field.press("Enter");
    await page.getByText("Pagar conta").waitFor();
    await expectTitles("MVP-P3-F06#1 adicionar", ["Comprar pão", "Pagar conta"]);

    await page.getByRole("link", { name: "Abrir Comprar pão", exact: true }).click();
    await expectHash("MVP-P3-F06#1 abrir", /^#\/todo\/.+/);
    await page.getByLabel("Título").waitFor();
    await expectValues("MVP-P3-F06#1 detalhe", ["Comprar pão", "", ""]);

    await page.getByLabel("Título").fill("Comprar pão integral");
    await page.getByLabel("Descrição").fill("Na padaria da esquina");
    await page.getByLabel("Data limite").fill("2026-11-15");
    await page.getByRole("button", { name: "Salvar" }).click();
    await expectHash("MVP-P3-F06#1 salvar", /^#\/$/);
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectTitles("MVP-P3-F06#1 salvo", ["Comprar pão integral", "Pagar conta"]);

    await page.getByRole("link", { name: "Abrir Comprar pão integral", exact: true }).click();
    await page.getByLabel("Título").waitFor();
    await expectValues("MVP-P3-F06#1 reabrir", ["Comprar pão integral", "Na padaria da esquina", "2026-11-15"]);
    await page.reload({ waitUntil: "load" });
    await page.getByLabel("Título").waitFor();
    await expectValues("MVP-P3-F06#1 recarregar", ["Comprar pão integral", "Na padaria da esquina", "2026-11-15"]);

    await page.getByRole("link", { name: "Voltar" }).click();
    await expectHash("MVP-P3-F06#1 voltar", /^#\/$/);
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectTitles("MVP-P3-F06#1 voltou", ["Comprar pão integral", "Pagar conta"]);

    // #2: excluir, cancelado e confirmado
    await page.getByRole("link", { name: "Abrir Comprar pão integral", exact: true }).click();
    await page.getByLabel("Título").waitFor();
    const messages: string[] = [];
    let answer: "dismiss" | "accept" = "dismiss";
    page.on("dialog", (d) => {
      messages.push(d.message());
      void (answer === "accept" ? d.accept() : d.dismiss());
    });
    await page.getByRole("button", { name: "Excluir" }).click();
    if (messages.length !== 1 || !messages[0].includes("Comprar pão integral")) {
      throw new Error(`MVP-P3-F06#2: confirm ${JSON.stringify(messages)}`);
    }
    await expectHash("MVP-P3-F06#2 cancelado", /^#\/todo\/.+/);
    await expectValues("MVP-P3-F06#2 cancelado", ["Comprar pão integral", "Na padaria da esquina", "2026-11-15"]);

    answer = "accept";
    await page.getByRole("button", { name: "Excluir" }).click();
    await expectHash("MVP-P3-F06#2 confirmado", /^#\/$/);
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectTitles("MVP-P3-F06#2 confirmado", ["Pagar conta"]);
    await page.reload({ waitUntil: "load" });
    await page.getByRole("button", { name: "Adicionar" }).waitFor();
    await expectTitles("MVP-P3-F06#2 recarregar", ["Pagar conta"]);

    if (problems.length > 0) throw new Error(`MVP-P3-F06: ${problems.join("; ")}`);
  } finally {
    await page.close();
  }
};

export default step;
