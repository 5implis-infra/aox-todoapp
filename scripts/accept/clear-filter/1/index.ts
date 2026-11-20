import { isMain, parseOnly, phaseDir, runStepFiles, withEnv, type AcceptEnv, type PhaseDef } from "../../lib.ts";

const dir = phaseDir(import.meta.url);

/** Runs the phase steps (`<ID>.ts` of this folder); no setup of its own. */
export async function runSteps(env: AcceptEnv, only?: string[]): Promise<void> {
  await runStepFiles(dir, env, only);
}

export const phase: PhaseDef = { name: "clear-filter-1", runSteps };

if (isMain(import.meta.url)) {
  const only = parseOnly(process.argv.slice(2));
  await withEnv((env) => runSteps(env, only));
  console.log("accept clear-filter-1: ok");
}
