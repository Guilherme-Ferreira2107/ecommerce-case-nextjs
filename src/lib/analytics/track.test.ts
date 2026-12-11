import { afterEach, describe, expect, it, vi } from "vitest";
import { track } from "./track";

afterEach(() => {
  vi.unstubAllGlobals();
  window.dataLayer = [];
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("track", () => {
  it("pushes the event onto window.dataLayer", () => {
    track({ name: "view_cart", items: [], value: 0 });

    expect(window.dataLayer).toContainEqual(
      expect.objectContaining({ event: "view_cart", value: 0 }),
    );
  });

  it("does nothing when window is undefined (SSR)", () => {
    vi.stubGlobal("window", undefined);

    expect(() =>
      track({ name: "view_cart", items: [], value: 0 }),
    ).not.toThrow();
  });

  it("creates dataLayer when it doesn't exist yet", () => {
    window.dataLayer = undefined;

    track({ name: "view_cart", items: [], value: 0 });

    expect(window.dataLayer).toHaveLength(1);
  });

  it("logs to console.debug outside of production", () => {
    vi.stubEnv("NODE_ENV", "test");
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});

    track({ name: "view_cart", items: [], value: 0 });

    expect(debugSpy).toHaveBeenCalledWith(
      "[analytics]",
      "view_cart",
      expect.objectContaining({ name: "view_cart" }),
    );
  });

  it("does not log to console.debug in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});

    track({ name: "view_cart", items: [], value: 0 });

    expect(debugSpy).not.toHaveBeenCalled();
  });
});
