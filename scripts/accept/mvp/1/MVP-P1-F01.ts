import type { Step } from "../../lib.ts";

/** MVP-P1-F01#1: root page opens with title "Todo app", lang pt-BR, single #app, no console error or failed request. */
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
    const title = await page.title();
    if (title !== "Todo app") throw new Error(`MVP-P1-F01#1: title "${title}"`);
    const lang = await page.getAttribute("html", "lang");
    if (lang !== "pt-BR") throw new Error(`MVP-P1-F01#1: lang "${lang}"`);
    const count = await page.locator("#app").count();
    if (count !== 1) throw new Error(`MVP-P1-F01#1: #app count ${count}`);
    if (problems.length > 0) throw new Error(`MVP-P1-F01#1: ${problems.join("; ")}`);
  } finally {
    await page.close();
  }
};

export default step;
