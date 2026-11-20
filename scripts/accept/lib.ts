import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { createServer as createNetServer } from "node:net";
import { fileURLToPath } from "node:url";

export type AcceptEnv = { baseURL: string; browser: import("@playwright/test").Browser };
export type Step = (env: AcceptEnv) => Promise<void>;
export type PhaseState = { state: "pass" | "pending"; key: string };
export type PhaseDef = {
  name: string;
  runSteps: (env: AcceptEnv, only?: string[]) => Promise<void>;
};

const NOT_STEP = /^(index|all|lib)\.ts$|\.test\.ts$/;

/** Reads `--only a, b` or `--only=a,b` from argv; undefined when absent. */
export function parseOnly(argv: string[]): string[] | undefined {
  let raw: string | undefined;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]!;
    if (a === "--only") raw = argv[i + 1] ?? "";
    else if (a.startsWith("--only=")) raw = a.slice("--only=".length);
  }
  if (raw === undefined) return undefined;
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/** Step ids available in a phase folder, from the file names (`<ID>.ts`). */
export function stepIdsFromFiles(files: string[]): string[] {
  return files.filter((f) => f.endsWith(".ts") && !NOT_STEP.test(f)).map((f) => f.slice(0, -3)).sort();
}

/** Selects the steps to run; throws, citing the id, when a requested id has no step. */
export function selectSteps(available: string[], only?: string[]): string[] {
  if (only === undefined) return [...available];
  for (const id of only) {
    if (!available.some((a) => a === id || a.startsWith(`${id}-`))) {
      throw new Error(`acceptance: no step for id "${id}"`);
    }
  }
  return available.filter((a) => only.some((id) => a === id || a.startsWith(`${id}-`)));
}

/** Parses the output of `accept state check`: `pass <key>` or `pending <key>`. */
export function parseState(output: string): PhaseState {
  const m = /^(pass|pending)\s+(\S+)/.exec(output.trim());
  if (!m) throw new Error(`acceptance: unexpected state output "${output.trim()}"`);
  return { state: m[1] as "pass" | "pending", key: m[2]! };
}

/** The all.ts decision: skip `pass`, run `pending`, set up only when something is pending. */
export function decideAll(states: Record<string, PhaseState>): {
  skip: string[];
  run: { name: string; key: string }[];
  needSetup: boolean;
} {
  const skip: string[] = [];
  const run: { name: string; key: string }[] = [];
  for (const [name, s] of Object.entries(states)) {
    if (s.state === "pass") skip.push(name);
    else run.push({ name, key: s.key });
  }
  return { skip, run, needSetup: run.length > 0 };
}

export async function runStepFiles(dir: string, env: AcceptEnv, only?: string[]): Promise<void> {
  const ids = selectSteps(stepIdsFromFiles(readdirSync(dir)), only);
  for (const id of ids) {
    const mod = (await import(`${dir}/${id}.ts`)) as { default: Step };
    await mod.default(env);
    console.log(`step ${id}: ok`);
  }
}

export function phaseDir(metaUrl: string): string {
  return fileURLToPath(new URL(".", metaUrl)).replace(/\/$/, "");
}

export function isMain(metaUrl: string): boolean {
  return process.argv[1] !== undefined && metaUrl === new URL(`file://${process.argv[1]}`).href;
}

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = createNetServer();
    srv.once("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const port = (srv.address() as { port: number }).port;
      srv.close(() => resolve(port));
    });
  });
}

/** Sets up Vite (free port, strictPort) and Chromium, runs fn, and always tears both down. */
export async function withEnv<T>(fn: (env: AcceptEnv) => Promise<T>): Promise<T> {
  const { chromium } = await import("@playwright/test");
  if (!existsSync(chromium.executablePath())) {
    execFileSync("pnpm", ["exec", "playwright", "install", "chromium"], { stdio: "inherit" });
  }
  const { createServer } = await import("vite");
  const port = await freePort();
  const server = await createServer({ server: { port, strictPort: true, host: "127.0.0.1" }, logLevel: "warn" });
  let browser: import("@playwright/test").Browser | undefined;
  try {
    await server.listen();
    browser = await chromium.launch();
    return await fn({ baseURL: `http://127.0.0.1:${port}`, browser });
  } finally {
    await browser?.close().catch(() => undefined);
    await server.close().catch(() => undefined);
  }
}

const AOXW = [".aoxw/kit/bin/aoxw.mjs"];

export function checkPhase(name: string): PhaseState {
  return parseState(execFileSync("node", [...AOXW, "accept", "state", "check", name], { encoding: "utf8" }));
}

export function recordPhase(name: string, key: string): void {
  execFileSync("node", [...AOXW, "accept", "state", "update", name, "--key", key], { stdio: "inherit" });
}

/** Runs the given phases checking each one's state; one setup, only if some are pending. */
export async function runPhases(phases: PhaseDef[]): Promise<void> {
  const states: Record<string, PhaseState> = {};
  for (const p of phases) states[p.name] = checkPhase(p.name);
  const d = decideAll(states);
  for (const n of d.skip) console.log(`phase ${n}: pass (skipped)`);
  if (!d.needSetup) return;
  await withEnv(async (env) => {
    for (const r of d.run) {
      await phases.find((p) => p.name === r.name)!.runSteps(env);
      recordPhase(r.name, r.key);
      console.log(`phase ${r.name}: pass`);
    }
  });
}
