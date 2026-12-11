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

interface DummyJsonFetchOptions {
  /** Seconds before Next.js revalidates the cached response. Omit for no caching. */
  revalidate?: number;
}

export async function dummyJsonFetch<T>(
  path: string,
  options: DummyJsonFetchOptions = {},
): Promise<T> {
  const url = `${BASE_URL}${path}`;

  let res: Response;
  try {
    res = await fetch(url, {
      next:
        options.revalidate !== undefined
          ? { revalidate: options.revalidate }
          : undefined,
    });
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
