---
name: case-phase
description: Avança a próxima fase pendente do case e-commerce (docs/plan.md) seguindo SDD — lê só o spec da tela, implementa, testa e marca concluída. Use quando o usuário disser "próxima fase", "continua o case" ou "/case-phase".
---

# case-phase

Executa um ciclo de SDD para este projeto sem precisar reconstruir o contexto da fase em texto a cada vez.

## Passos

1. Leia `docs/plan.md`. Identifique o primeiro item `- [ ]` (fase pendente). Se todas estiverem marcadas, avise o usuário e pare.
2. Leia **só** o arquivo de spec relevante em `docs/spec/` para essa fase (ex.: Fase 1 → `docs/spec/vitrine.md`; Fase 4/5/6/7 não têm spec de tela — use a descrição da própria fase em `plan.md` e, se aplicável, `docs/spec/nfr.md`). Não releia specs de fases já concluídas.
3. Se a descrição da fase tiver uma nota "Antes de codar: pesquisar X", faça essa pesquisa pontual antes de implementar — não assuma de memória. Para dúvidas sobre a API do Next.js, prefira `node_modules/next/dist/docs/` (bundlado, casa exatamente com a versão instalada) a buscar na web — nesta sandbox o `WebFetch` para `nextjs.org` falha por conectividade; `WebSearch` funciona como alternativa quando a dúvida não é só sobre Next.
4. Implemente seguindo a regra de dependência das camadas (`app → components/hooks → services/store → lib`, ver `docs/decisions.md` item 2). Reuse o que já existe em `src/lib`, `src/services`, `src/store`, `src/hooks`, `src/components` antes de criar algo novo.
5. Rode só os testes/comandos relevantes à fase (ex.: `npx vitest run src/caminho/do/arquivo.test.ts`), não a suíte inteira — suíte completa e Playwright só se rodam no fechamento da Fase 5 e no fechamento geral (ver `docs/decisions.md`/`plan.md`).
6. Verifique manualmente no browser (dev server + `claude-in-chrome` ou skill `/run`) o fluxo da fase antes de marcar como concluída.
7. Marque a fase como `- [x]` em `docs/plan.md`. Se algo ficou consciente adiado, registre em "Itens adiados" no mesmo arquivo.
8. Resuma pro usuário em 2-3 linhas o que foi feito e qual é a próxima fase pendente.
