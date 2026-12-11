import { describe, expect, it } from "vitest";
import { buildProductPath, parseProductId, slugify } from "./slug";

describe("slugify", () => {
  it("lowercases and hyphenates non-alphanumeric sequences", () => {
    expect(slugify("Essence Mascara Lash Princess")).toBe(
      "essence-mascara-lash-princess",
    );
  });

  it("strips accents", () => {
    expect(slugify("Café com Açúcar")).toBe("cafe-com-acucar");
  });

  it("trims leading and trailing hyphens", () => {
    expect(slugify("  Produto!!  ")).toBe("produto");
  });
});

describe("buildProductPath", () => {
  it("builds a path with the id prefixed to the slugified title", () => {
    expect(buildProductPath({ id: 1, title: "Essence Mascara" })).toBe(
      "/produto/1-essence-mascara",
    );
  });
});

describe("parseProductId", () => {
  it("parses a bare numeric id", () => {
    expect(parseProductId("1")).toBe(1);
  });

  it("parses the numeric prefix of a slugged id", () => {
    expect(parseProductId("1-essence-mascara")).toBe(1);
  });

  it("returns null when there is no leading number", () => {
    expect(parseProductId("essence-mascara")).toBeNull();
  });

  it("returns null when the digits overflow to Infinity", () => {
    expect(parseProductId("9".repeat(400))).toBeNull();
  });
});
