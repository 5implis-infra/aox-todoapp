import { isMain, runPhases, type PhaseDef } from "../lib.ts";
import { phase as clearDone1 } from "./1/index.ts";

/** Delivered phases of the `clear-done` plan; add each phase when it is delivered. */
export const phases: PhaseDef[] = [clearDone1];

if (isMain(import.meta.url)) {
  await runPhases(phases);
  console.log("accept clear-done all: ok");
}
