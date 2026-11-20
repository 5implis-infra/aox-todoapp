import { describe, expect, it } from "vitest";
import { worktreePort } from "./worktree-port.ts";

describe("worktreePort", () => {
  it("MVP-P1-F02#1 is deterministic and within 5200-5999", () => {
    const roots = ["/a/b", "/a/c", "/home/x/wt/MVP-P1-F02", "/"];
    for (const root of roots) {
      const p = worktreePort({ root, env: {} });
      expect(worktreePort({ root, env: {} })).toBe(p);
      expect(p).toBeGreaterThanOrEqual(5200);
      expect(p).toBeLessThanOrEqual(5999);
    }
  });

  it("MVP-P1-F02#2 valid APP_PORT wins over the hash", () => {
    expect(worktreePort({ root: "/a", env: { APP_PORT: "8080" } })).toBe(8080);
    expect(worktreePort({ root: "/a", env: { APP_PORT: "65535" } })).toBe(65535);
  });

  it("MVP-P1-F02#2 empty, non-numeric or out-of-range APP_PORT falls back to the hash", () => {
    const hash = worktreePort({ root: "/a", env: {} });
    for (const v of ["", "abc", "0", "65536", "-1", "80.5", "12px"]) {
      expect(worktreePort({ root: "/a", env: { APP_PORT: v } })).toBe(hash);
    }
  });
});
