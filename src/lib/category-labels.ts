const LABELS: Record<string, string> = {
  beauty: "Beleza",
  fragrances: "Perfumaria",
  furniture: "Móveis",
  groceries: "Mercearia",
  "home-decoration": "Decoração",
  "kitchen-accessories": "Cozinha",
  laptops: "Notebooks",
  "mens-shirts": "Camisas Masculinas",
  "mens-shoes": "Calçados Masculinos",
  "mens-watches": "Relógios Masculinos",
  "mobile-accessories": "Acessórios para Celular",
  motorcycle: "Motocicletas",
  "skin-care": "Cuidados com a Pele",
  smartphones: "Smartphones",
  "sports-accessories": "Artigos Esportivos",
  sunglasses: "Óculos de Sol",
  tablets: "Tablets",
  tops: "Blusas",
  vehicle: "Veículos",
  "womens-bags": "Bolsas Femininas",
  "womens-dresses": "Vestidos",
  "womens-jewellery": "Joias Femininas",
  "womens-shoes": "Calçados Femininos",
  "womens-watches": "Relógios Femininos",
};

/** Traduz o nome de categoria da DummyJSON; mantém o original se não mapeado. */
export function translateCategory(slug: string, fallback: string): string {
  return LABELS[slug] ?? fallback;
}
