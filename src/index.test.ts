import { describe, expect, it } from "vitest";
import { netBalances, splitEqually } from "./index.js";

describe("splitEqually", () => {
  it("splits evenly (divisible)", () => {
    expect(splitEqually(1000, 4)).toBe(250);
  });
  it("rejects zero people", () => {
    expect(() => splitEqually(100, 0)).toThrow();
  });
  it("handles remainder correctly for 10 cents / 3 people", () => {
    expect(splitEqually(10, 3)).toBe(3);
  });
  it("handles single person split", () => {
    expect(splitEqually(500, 1)).toBe(500);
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
  it("handles all-zero balances", () => {
    const result = netBalances([
      { name: "Asha", paidCents: 0 },
      { name: "Ben", paidCents: 0 },
    ]);
    expect(result.get("Asha")).toBe(0);
    expect(result.get("Ben")).toBe(0);
  });
  it("handles single payer balances", () => {
    const result = netBalances([
      { name: "Asha", paidCents: 1000 },
    ]);
    expect(result.get("Asha")).toBe(0);
  });
});
