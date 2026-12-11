# Spec — Vitrine

Requisito do case: "grade de produtos com imagem, nome e preço; paginação ou scroll infinito; filtro por categoria refletido na URL (dá para compartilhar o link filtrado)."

## Critérios de aceite

1. `/` renderiza uma grade de produtos vindos da DummyJSON, cada card com imagem (thumbnail), nome e preço (preço com desconto quando houver, preço original tachado ao lado).
2. Categoria selecionada reflete em `?category=<slug>` na URL; recarregar a página ou colar o link em outra aba reproduz o mesmo filtro.
3. Paginação reflete em `?page=<n>` na URL (escolhida sobre infinite scroll — ver ADR #1 em `decisions.md` do porquê: link compartilhável + SEO/back-button mais robustos).
4. Estado de **carregamento**: skeleton/placeholder na grade enquanto busca.
5. Estado **vazio**: categoria sem produtos mostra mensagem clara, não grade quebrada.
6. Estado de **erro**: falha da DummyJSON mostra mensagem de erro com ação de tentar novamente, não tela branca.
7. Grid responsivo (1 coluna mobile → N colunas desktop).
8. Navegação completa por teclado: filtro de categoria, cards (foco visível) e paginação operáveis sem mouse; leitor de tela anuncia nome e preço de cada produto.
9. Instrumentação: `view_item_list` ao renderizar a página (com a categoria ativa), `select_item` ao clicar/ativar um card.

## Fora de escopo desta tela

- Busca textual (não pedida).
- Ordenação por preço/relevância (diferencial não escolhido — ver `docs/plan.md`).
