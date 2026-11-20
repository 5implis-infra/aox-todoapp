// Roteador por hash (ADR 0005): monta a tela da rota e a troca a cada `hashchange`.
import type { TodoRepository } from "../domain/repository.ts";
import { mountDetailScreen } from "../ui/detail/detail-screen.ts";
import { mountListScreen } from "../ui/list/list-screen.ts";
import { parseRoute } from "./routes.ts";

export interface RouterDeps {
  repository: TodoRepository;
  /** Gerador de `id` (no app, `crypto.randomUUID()`). */
  newId: () => string;
  /** Confirmação do usuário (no app, `window.confirm`). */
  confirm: (message: string) => boolean;
  /** Onde o hash vive (no app, `window.location`). */
  location: { hash: string };
  /** Emissor do `hashchange` (no app, `window`). */
  target: Pick<EventTarget, "addEventListener" | "removeEventListener">;
}

/** Inicia o roteador no contêiner e devolve a parada. */
export function startRouter(
  container: HTMLElement,
  { repository, newId, confirm, location, target }: RouterDeps,
): () => void {
  let unmount: (() => void) | null = null;

  function show(): void {
    unmount?.();
    const route = parseRoute(location.hash);
    unmount =
      route.name === "detail"
        ? mountDetailScreen(container, {
            repository,
            id: route.id,
            confirm,
            navigate: (href) => {
              location.hash = href;
            },
          })
        : mountListScreen(container, { repository, newId, confirm });
  }

  target.addEventListener("hashchange", show);
  show();

  return () => {
    target.removeEventListener("hashchange", show);
    unmount?.();
    unmount = null;
    container.replaceChildren();
  };
}
