import { isMain, runPhases, type PhaseDef } from "../lib.ts";
import { phase as doneFooter1 } from "./1/index.ts";

/** Delivered phases of the `done-footer` plan; add each phase when it is delivered. */
export const phases: PhaseDef[] = [doneFooter1];

if (isMain(import.meta.url)) {
  await runPhases(phases);
  console.log("accept done-footer all: ok");
}
