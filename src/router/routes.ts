export type Route = { name: "list" } | { name: "detail"; id: string };

const LIST: Route = { name: "list" };
const PREFIX = "/todo/";

export function parseRoute(hash: string): Route {
  const path = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!path.startsWith(PREFIX)) return { ...LIST };
  const raw = path.slice(PREFIX.length);
  if (raw === "" || raw.includes("/")) return { ...LIST };
  try {
    const id = decodeURIComponent(raw);
    return id === "" ? { ...LIST } : { name: "detail", id };
  } catch {
    return { ...LIST };
  }
}

export function hrefFor(route: Route): string {
  return route.name === "detail" ? `#${PREFIX}${encodeURIComponent(route.id)}` : "#/";
}
