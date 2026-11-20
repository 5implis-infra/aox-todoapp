import { describe, expect, it } from "vitest";
import { decideAll, parseOnly, parseState, selectSteps, stepIdsFromFiles } from "./lib.ts";

describe("MVP-P1-A01 --only and step selection", () => {
  it("MVP-P1-A01#1 splits ids by comma, trimming the ends", () => {
    expect(parseOnly(["--only", " A-1 , B-2,C-3 "])).toEqual(["A-1", "B-2", "C-3"]);
    expect(parseOnly(["--only=A-1,B-2"])).toEqual(["A-1", "B-2"]);
    expect(parseOnly([])).toBeUndefined();
  });
  it("MVP-P1-A01#1 fails citing the id that has no step", () => {
    expect(() => selectSteps(["X-1"], ["X-1", "Y-2"])).toThrow(/Y-2/);
  });
  it("MVP-P1-A01#1 without --only selects every step of the phase", () => {
    const ids = stepIdsFromFiles(["index.ts", "all.ts", "X-1.ts", "Z-3.ts", "lib.test.ts", "notes.md"]);
    expect(selectSteps(ids)).toEqual(["X-1", "Z-3"]);
    expect(selectSteps(ids, ["Z-3"])).toEqual(["Z-3"]);
  });
});

describe("MVP-P1-A01 all.ts decision", () => {
  it("MVP-P1-A01#2 skips pass, runs pending with its key, sets up only when pending", () => {
    const d = decideAll({
      "mvp-1": parseState("pass k1\n"),
      "mvp-2": parseState("pending k2\n"),
    });
    expect(d.skip).toEqual(["mvp-1"]);
    expect(d.run).toEqual([{ name: "mvp-2", key: "k2" }]);
    expect(d.needSetup).toBe(true);
  });
  it("MVP-P1-A01#2 asks for no setup when everything passed", () => {
    const d = decideAll({ "mvp-1": parseState("pass k1") });
    expect(d.run).toEqual([]);
    expect(d.needSetup).toBe(false);
  });
  it("MVP-P1-A01#2 rejects an unknown state output", () => {
    expect(() => parseState("weird")).toThrow();
  });
});
