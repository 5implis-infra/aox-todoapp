import { isMain, runPhases, type PhaseDef } from "../lib.ts";
import { phase as counter1 } from "./1/index.ts";

/** Delivered phases of the `counter` plan; add each phase when it is delivered. */
export const phases: PhaseDef[] = [counter1];

if (isMain(import.meta.url)) {
  await runPhases(phases);
  console.log("accept counter all: ok");
}
