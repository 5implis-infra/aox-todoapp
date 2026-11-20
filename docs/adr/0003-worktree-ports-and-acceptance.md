# 0003. Porta por worktree e validação de aceite

- **Status:** aceito, com a porta de desenvolvimento mudada na validação da stack (`docs/product/stack-validation.md`, 2026-10-28)
- **Data:** 2026-10-28
- **Fase:** mvp/1

## Contexto

O workflow roda vários itens ao mesmo tempo, cada um na sua worktree (`.aoxw/wt/<ID>`), e a fase na sua (`.aoxw/wt/mvp/phase-1`). Duas worktrees com `pnpm dev`, ou um aceite rodando enquanto alguém usa o dev, não podem disputar a mesma porta. O aceite de cada fase roda o sistema real, sem interação, e precisa ser idempotente.

## Decisão

- **Porta de desenvolvimento** (`scripts/worktree-port.ts`): a variável `APP_PORT`, quando existe; sem ela, uma porta inicial determinística na faixa 5200–5999, calculada pelo hash do caminho absoluto da raiz da worktree. O `vite.config.ts` (`server.port` e `preview.port`) usa essa porta com `strictPort: false`: se ela estiver ocupada, o Vite sobe na próxima porta livre e a mostra no terminal. O hash só escolhe onde começar; não garante uma porta exclusiva (lição do kit: a porta derivada de hash colide).
- **Porta do fim a fim** (`playwright.config.ts`, fases 2 e 3): uma porta livre pedida ao sistema (porta 0 de um servidor `net`) quando o config carrega, usada no `baseURL` e no `webServer`, com `strictPort` e `reuseExistingServer: false`. Não usa a porta de desenvolvimento.
- **Aceite:** os scripts de `scripts/accept/` sobem o Vite pela API JavaScript numa porta livre pedida ao sistema (porta 0 de um servidor `net`), com `strictPort`, e o Chromium do Playwright. O `index.ts` de cada fase faz o setup e o teardown (em `finally`), aceita `--only <IDs>` e falha quando um ID não tem o seu `<ID>.ts`. O `scripts/accept/mvp/all.ts` roda as fases entregues do plano `mvp` e o `scripts/accept/all.ts` roda os `all.ts` de cada plano, com o estado do kit (`accept state check` e `accept state update`).
- **Navegador:** o Chromium só é instalado quando `chromium.executablePath()` não existe.

## Consequências

- Duas worktrees com `pnpm dev` sempre sobem; numa colisão de hash, a segunda fica na próxima porta livre.
- O `localStorage` é por origem: quando o dev muda de porta, a lista do dev aparece vazia. Aceito no MVP; o `APP_PORT` fixa a porta.
- O aceite e o fim a fim não dependem da porta de desenvolvimento e rodam ao lado de um `pnpm dev` aberto.
- O setup sobe uma vez por execução; os passos não sobem nada.

## Alternativas consideradas

- **Porta fixa (5173):** colide entre worktrees.
- **Hash com `strictPort: true`** (a versão proposta deste ADR): falha na colisão e exige o `APP_PORT` à mão; trocada na validação da stack.
- **Porta aleatória no dev:** muda a cada execução e quebra os favoritos e o `baseURL`.
- **Test runner do Playwright para o aceite:** o filtro `--only` e o estado do kit ficam mais simples num script próprio.
