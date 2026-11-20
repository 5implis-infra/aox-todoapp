# 0001. Stack: Vite + TypeScript sem framework, pnpm, Vitest e Playwright

- **Status:** aceito
- **Data:** 2026-10-28
- **Fase:** mvp/1

## Contexto

O brief (`docs/briefing/mvp/brief.md`, "Decisions already made") já fixou a stack: Vite + TypeScript sem framework de UI, pnpm, Vitest no domínio e Playwright nas duas telas, perfil `node-pnpm`. O app é pequeno, roda só no navegador e persiste em `localStorage`. O workflow exige os comandos `check`, o aceite da fase com passos e o aceite de todas as fases.

## Decisão

- **Build e dev:** Vite, com `index.html` na raiz e `src/main.ts` como entrada. Sem framework de UI: DOM direto nas fases 2 e 3.
- **Linguagem:** TypeScript em modo `strict`, com `tsc --noEmit` como typecheck.
- **Testes de unidade e integração:** Vitest, com `maxWorkers` lido de `AOXW_TEST_WORKERS` (padrão 1). As integrações com `localStorage` rodam num ambiente DOM do Vitest (happy-dom, por arquivo de teste).
- **Fim a fim e aceite:** a biblioteca do Playwright (`@playwright/test`), com o Chromium; os scripts de aceite em TypeScript rodam com `tsx`.
- **`check`:** typecheck e testes do Vitest. Sem linter no MVP.
- **Pacotes:** pnpm, com a versão fixada em `packageManager` do `package.json` e Node 24.

## Consequências

- Nenhuma dependência de runtime: só dependências de desenvolvimento.
- Sem linter, o `check` não pega estilo; o typecheck `strict` cobre os erros de tipo. Um linter pode entrar depois, num item próprio.
- As versões exatas são as que o pnpm instalar no item de fundação, respeitando o `minimumReleaseAge` (conferir).

## Alternativas consideradas

- **Framework de UI (React, Svelte):** fora do escopo do brief.
- **Jest:** mais configuração com Vite e TypeScript do que o Vitest.
- **jsdom em vez de happy-dom:** serve igual para `localStorage`; happy-dom é mais leve.
