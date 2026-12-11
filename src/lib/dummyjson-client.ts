const BASE_URL = "https://dummyjson.com";

export class DummyJsonError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "DummyJsonError";
  }
}

/**
 * Thin fetch wrapper for the DummyJSON API. Caching is handled one layer up,
 * by the `'use cache'` directive on the services that call this (see
 * docs/decisions.md item 5) — this function stays a plain, uncached fetch.
 */
export async function dummyJsonFetch<T>(path: string): Promise<T> {
  const url = `${BASE_URL}${path}`;

  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new DummyJsonError(`Falha de rede ao acessar ${path}`);
  }

  if (!res.ok) {
    throw new DummyJsonError(
      `DummyJSON respondeu ${res.status} para ${path}`,
      res.status,
    );
  }

  return res.json() as Promise<T>;
}
