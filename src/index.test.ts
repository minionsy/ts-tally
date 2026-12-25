import { describe, expect, it } from "vitest";
import { netBalances, splitEqually } from "./index.js";

describe("splitEqually", () => {
  it("splits evenly (divisible)", () => {
    expect(splitEqually(1000, 4)).toBe(250);
  });
  it("rejects zero people", () => {
    expect(() => splitEqually(100, 0)).toThrow();
  });
});

describe("netBalances", () => {
  it("credits the payer", () => {
    const result = netBalances([
      { name: "Asha", paidCents: 900 },
      { name: "Ben", paidCents: 0 },
      { name: "Cy", paidCents: 0 },
    ]);
    expect(result.get("Asha")).toBe(600);
    expect(result.get("Ben")).toBe(-300);
  });
});
