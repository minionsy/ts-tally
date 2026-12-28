import { describe, expect, it } from "vitest";
import { netBalances, splitEqually } from "./index.js";

describe("splitEqually", () => {
  it("splits evenly (divisible)", () => {
    expect(splitEqually(1000, 4)).toBe(250);
  });
  it("rejects zero people", () => {
    expect(() => splitEqually(100, 0)).toThrow();
  });
  it("throws on NaN", () => {
    expect(() => splitEqually(NaN, 2)).toThrow();
    expect(() => splitEqually(100, NaN)).toThrow();
  });
  it("throws on Infinity", () => {
    expect(() => splitEqually(Infinity, 2)).toThrow();
    expect(() => splitEqually(100, Infinity)).toThrow();
  });
  it("throws on negative totalCents", () => {
    expect(() => splitEqually(-50, 2)).toThrow();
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
  it("throws on empty input", () => {
    expect(() => netBalances([])).toThrow();
  });
  it("throws on malformed input", () => {
    expect(() => netBalances(null as any)).toThrow();
    expect(() => netBalances([{ name: "Asha", paidCents: NaN }] as any)).toThrow();
    expect(() => netBalances([{ name: null, paidCents: 100 }] as any)).toThrow();
  });
});
