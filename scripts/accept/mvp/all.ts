import { isMain, runPhases, type PhaseDef } from "../lib.ts";
import { phase as mvp1 } from "./1/index.ts";
import { phase as mvp2 } from "./2/index.ts";
import { phase as mvp3 } from "./3/index.ts";

/** Delivered phases of the `mvp` plan; add each phase when it is delivered. */
export const phases: PhaseDef[] = [mvp1, mvp2, mvp3];

if (isMain(import.meta.url)) {
  await runPhases(phases);
  console.log("accept mvp all: ok");
}
