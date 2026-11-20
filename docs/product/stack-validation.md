# Validação da stack e das decisões (2026-10-28)

Sessão com o usuário, pedida no ponto de contato da fase 1 (`VALIDATE · phase mvp/1 · turn 2`), pelo guia `.aoxw/kit/playbooks/stack-validation.md`. As respostas vieram pela sessão coordenadora do ensaio, que fala pelo usuário: "segue com as 7 recomendações". "conferir" marca o que o Executor verifica na versão instalada.

Versões estáveis no `registry.npmjs.org` em 2026-10-28: vite 8.3.5 (2026-10-21), typescript 7.0.2 (2026-07-08), vitest 5.0.5 (2026-10-15; peer `vite ^6.4 || ^7 || ^8`, `@types/node ^22 || >=24`), @playwright/test 1.64.1 (2026-10-14), happy-dom 21.0.4 (2026-10-20), tsx 4.23.15 (2026-09-20), pnpm 12.16.1 (linha 11 até 11.28.9). Na máquina: Node 24.21.0 e pnpm 11.4.0. Licenças MIT ou Apache-2.0; todos mantidos.

## Decisions

### Kept

- **Vite + TypeScript sem framework de UI, ESM** (ADR 0001): Vite 8.3.5 (`engines.node ^20.19 || >=22.12`).
- **Vitest** (ADR 0001): 5.0.5, compatível com o Vite 8 e o Node 24.
- **Biblioteca do Playwright com o Chromium** para o aceite e o fim a fim (ADR 0001): 1.64.1. O Chromium fica fixado pela versão do `@playwright/test`.
- **TypeScript 7.0.2**, fixado. É o compilador nativo, sem a API JS do compilador; nada no projeto depende dela (o Vite e o Vitest transpilam por conta própria, o `tsc` só faz o typecheck `--noEmit`). Conferir: o `tsc` 7 com os tipos `vite/client` e os do Vitest.
- **`tsx` nos scripts de aceite** (ADR 0001): 4.23.15. O Node 24 roda `.ts` sozinho, mas exige sintaxe apagável e extensão `.ts` nos imports, o que conflita com os imports no estilo do Vite em `src/`.
- **happy-dom na integração do `localStorage`** (ADR 0001): 21.0.4. Prova a semântica real do `Storage` (coerção para texto, cota).
- **Modelo `Todo`, domínio puro e contrato do repositório** (ADR 0002), inteiro.
- **Sem linter no MVP** (ADR 0001, resposta 1 do ponto de contato).
- **CI só com o `check`**, Node 24 (MVP-P1-F07).
- **Remoto** `5implis-infra/aoxw-todo-test`, privado (resposta 2 do ponto de contato).
- **Aceite numa porta livre do sistema**, com setup e teardown no `index.ts` (ADR 0003).

### Changed

- **Porta de desenvolvimento** (ADR 0003): de "hash do caminho com `strictPort: true`" para "`APP_PORT` ou, sem ela, a porta do hash como ponto de partida, com `strictPort: false`: o Vite sobe na próxima porta livre". O fim a fim das fases 2 e 3 usa uma porta livre pedida ao sistema, e não a do dev. Motivo: a lição do kit, a porta derivada de hash colide. Consequência aceita: o `localStorage` é por origem, e o dev que muda de porta mostra a lista vazia.

### New

- **pnpm 11.4.0 fixado** em `packageManager` do `package.json`: a versão instalada, sem download fora do sandbox e igual em todas as worktrees.
- **Versões exatas:** `saveExact` (sem `^`) no `package.json`, com o `minimumReleaseAge` padrão do pnpm. A versão que ele recusar é fixada à mão numa anterior, sem contornar a regra. Conferir: a chave na configuração do pnpm 11 (`pnpm-workspace.yaml` ou `.npmrc`).
- **Módulos e `tsconfig`:** `"type": "module"`, `moduleResolution: "bundler"`, `verbatimModuleSyntax`, `strict` e `noEmit`. Conferir: as opções no TypeScript 7.

### Deferred

- **pnpm 12** (12.16.1): a subida fica para um item próprio, depois do MVP.
- **Deploy e operação:** o MVP não tem deploy. Sem saúde, imagem nem logs a decidir.

### Não se aplicam

Servidor, dados (banco), autenticação e contratos além do ADR 0002: o app é só cliente, com `localStorage`. Documentação: o formato de ADR atual basta, sem diagramas C4.

## Affects

| Target | Change |
| --- | --- |
| ADR 0003 | `proposto` → `aceito`; porta de desenvolvimento com `strictPort: false` a partir do hash; porta livre do sistema no `playwright.config.ts` |
| ADR 0001 | Sem edição: as versões fixadas, o `saveExact`, o pnpm 11.4.0 e o `tsconfig` desta validação o completam |
| MVP-P1-F02 | `vite.config.ts` com `strictPort: false`; `playwright.config.ts` com a porta livre do sistema, não `worktreePort`; o critério 4 (duas worktrees no ar) continua; o critério 1 não precisa mais de portas diferentes por caminho, só da mesma porta inicial para o mesmo caminho |
| MVP-P1-A01 | `packageManager: pnpm@11.4.0`, versões exatas desta validação, `saveExact`, `"type": "module"` e o `tsconfig` acima |
| MVP-P1-F07 | CI com o pnpm de `packageManager` e Node 24 |

## Pending

- Conferir, no item de fundação (MVP-P1-A01): o `tsc` 7 com os tipos do Vite e do Vitest; a chave do `saveExact` no pnpm 11; o `minimumReleaseAge` com as versões acima.
- Fora do sandbox, como o config já diz: o `pnpm install`, o download do Chromium (`playwright install chromium`, só quando `chromium.executablePath()` não existe) e o `pnpm accept:*`.
