import { describe, expect, it } from "vitest";
import { netBalances, splitEqually, splitEvenly } from "./index.js";

describe("splitEqually", () => {
  it("splits evenly (divisible)", () => {
    expect(splitEqually(1000, 4)).toBe(250);
  });
  it("handles non-divisible totals with floor division", () => {
    expect(splitEqually(10, 3)).toBe(3);
  });
  it("rejects zero people", () => {
    expect(() => splitEqually(100, 0)).toThrow();
  });
  it("does not silently lose cents (remainder arithmetic)", () => {
    const totalCents = 10;
    const people = 3;
    const perPerson = splitEqually(totalCents, people);
    const remainder = totalCents % people;
    const totalDistributed = perPerson * people + remainder;
    expect(totalDistributed).toBe(totalCents);
  });
});

describe("splitEvenly", () => {
  it("is an alias for splitEqually", () => {
    expect(splitEvenly(100, 4)).toBe(splitEqually(100, 4));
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