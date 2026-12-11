/** Normaliza um título em slug: minúsculas, sem acento, hifens no lugar de não-alfanuméricos. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Path canônico do PDP, com o slug do título pendurado no id (`/produto/1-essence-mascara`).
 * O id continua sendo a fonte de verdade do lookup — ver `parseProductId`.
 */
export function buildProductPath({
  id,
  title,
}: {
  id: number;
  title: string;
}): string {
  return `/produto/${id}-${slugify(title)}`;
}

/** Extrai o id numérico do segmento de rota `[id]` (aceita tanto "1" quanto "1-slug-qualquer"). */
export function parseProductId(param: string): number | null {
  const match = /^(\d+)/.exec(param);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isFinite(id) ? id : null;
}
