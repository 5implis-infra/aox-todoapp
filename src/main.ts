import "./style.css";
import { startRouter } from "./router/router.ts";
import { createLocalStorageRepository } from "./storage/local-storage-repository.ts";

startRouter(document.querySelector<HTMLElement>("#app")!, {
  repository: createLocalStorageRepository(localStorage),
  newId: () => crypto.randomUUID(),
  confirm: (message) => window.confirm(message),
  location: window.location,
  target: window,
});
