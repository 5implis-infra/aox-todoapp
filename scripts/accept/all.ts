import { runPhases } from "./lib.ts";
import { phases as mvp } from "./mvp/all.ts";
import { phases as counter } from "./counter/all.ts";
import { phases as clearDone } from "./clear-done/all.ts";
import { phases as openFirst } from "./open-first/all.ts";
import { phases as doneFooter } from "./done-footer/all.ts";
import { phases as openTitle } from "./open-title/all.ts";
import { phases as clearFilter } from "./clear-filter/all.ts";

// No-prefix plan phases: none. Prefixed plans: mvp, counter, clear-done, open-first, done-footer, open-title, clear-filter. Legacy suites: none.
await runPhases([...mvp, ...counter, ...clearDone, ...openFirst, ...doneFooter, ...openTitle, ...clearFilter]);
console.log("accept all: ok");
