import { describe, expect, it } from "vitest";
import { greet } from "./index.js";

describe("greet", () => {
  it("returns a formatted greeting with the package name", () => {
    expect(greet("Monorepo")).toBe("Hello, Monorepo! (from @repo/utils)");
  });
});
