import { expect, test } from "@playwright/test";

function parseCurrency(text: string): number {
  const match = text.match(/[\d.,]+/);
  if (!match) throw new Error(`No currency amount found in "${text}"`);
  return Number(match[0].replace(/\./g, "").replace(",", "."));
}

test("caminho feliz: vitrine → filtro → PDP → sacola", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Vitrine" })).toBeVisible();

  // filtra por categoria (primeiro botão real, pulando "Todos") e confere a URL
  const categoryNav = page.getByRole("navigation", {
    name: "Filtrar por categoria",
  });
  await categoryNav.getByRole("button").nth(1).click();
  await expect(page).toHaveURL(/category=/);

  // abre o primeiro produto da grade filtrada
  const firstProductLink = page.locator('a[href^="/produto/"]').first();
  const productTitle = (
    await firstProductLink.locator("p").first().textContent()
  )?.trim();
  await firstProductLink.click();

  await expect(page).toHaveURL(/\/produto\/\d+/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    productTitle ?? "",
  );

  // adiciona o produto e usa o stepper que aparece no próprio PDP — deve virar
  // quantidade 2 na mesma linha, não duas linhas
  const addToCartButton = page.getByRole("button", {
    name: /adicionar à sacola/i,
  });
  await addToCartButton.click();
  await expect(page.getByRole("status")).toHaveText(/adicionado à sacola/i);
  await page.getByRole("button", { name: /aumentar quantidade/i }).click();

  await page.getByRole("link", { name: /sacola/i }).click();
  await expect(page).toHaveURL(/\/sacola/);

  // só deve haver uma linha (merge de quantidade, não duplicação)
  await expect(page.getByRole("button", { name: /remover/i })).toHaveCount(1);

  const unitPriceText = await page
    .getByText(/\/ unidade$/)
    .first()
    .textContent();
  const quantityText = await page.getByText(/^\d+$/).first().textContent();
  const unitPrice = parseCurrency(unitPriceText ?? "");
  const quantity = Number(quantityText);
  expect(quantity).toBe(2);

  const lineSubtotalText = await page
    .getByRole("button", { name: /remover/i })
    .locator("..")
    .getByText(/^US\$/)
    .textContent();
  const summarySubtotalText = await page
    .getByText(/^\d+ itens$/)
    .locator("..")
    .getByText(/^US\$/)
    .textContent();

  expect(parseCurrency(lineSubtotalText ?? "")).toBeCloseTo(
    unitPrice * quantity,
    2,
  );
  expect(parseCurrency(summarySubtotalText ?? "")).toBeCloseTo(
    parseCurrency(lineSubtotalText ?? ""),
    2,
  );

  // remover o único item leva ao estado vazio
  await page.getByRole("button", { name: /remover/i }).click();
  await expect(page.getByText("Sua sacola está vazia")).toBeVisible();
});
