import { defineConfig } from "vite";
import { worktreePort } from "./scripts/worktree-port.ts";

const port = worktreePort({ root: process.cwd(), env: process.env });

export default defineConfig({
  server: { port, strictPort: false },
  preview: { port, strictPort: false },
});
