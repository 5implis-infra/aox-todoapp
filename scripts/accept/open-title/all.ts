import { isMain, runPhases, type PhaseDef } from "../lib.ts";
import { phase as openTitle1 } from "./1/index.ts";

/** Delivered phases of the `open-title` plan; add each phase when it is delivered. */
export const phases: PhaseDef[] = [openTitle1];

if (isMain(import.meta.url)) {
  await runPhases(phases);
  console.log("accept open-title all: ok");
}
