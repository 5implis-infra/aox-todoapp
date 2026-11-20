import { isMain, runPhases, type PhaseDef } from "../lib.ts";
import { phase as clearFilter1 } from "./1/index.ts";

/** Delivered phases of the `clear-filter` plan; add each phase when it is delivered. */
export const phases: PhaseDef[] = [clearFilter1];

if (isMain(import.meta.url)) {
  await runPhases(phases);
  console.log("accept clear-filter all: ok");
}
