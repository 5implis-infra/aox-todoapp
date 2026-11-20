import { createHash } from "node:crypto";

export const PORT_MIN = 5200;
export const PORT_MAX = 5999;

function validPort(value: string | undefined): number | undefined {
  if (value === undefined || !/^\d+$/.test(value.trim())) return undefined;
  const n = Number(value.trim());
  return n >= 1 && n <= 65535 ? n : undefined;
}

/** APP_PORT when valid; otherwise a deterministic start port in 5200-5999 from the root path hash. */
export function worktreePort({
  root,
  env = process.env,
}: {
  root: string;
  env?: Record<string, string | undefined>;
}): number {
  const fromEnv = validPort(env.APP_PORT);
  if (fromEnv !== undefined) return fromEnv;
  const hash = createHash("sha256").update(root).digest().readUInt32BE(0);
  return PORT_MIN + (hash % (PORT_MAX - PORT_MIN + 1));
}
