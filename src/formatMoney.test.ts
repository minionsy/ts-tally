import { describe, expect, it } from "vitest";
import { formatMoney } from "./formatMoney.js";

describe("formatMoney", () => {
  it("formats positive cent values correctly", () => {
    expect(formatMoney(1050)).toBe("$10.50");
    expect(formatMoney(900)).toBe("$9.00");
    expect(formatMoney(5)).toBe("$0.05");
  });

  it("formats zero correctly", () => {
    expect(formatMoney(0)).toBe("$0.00");
  });

  it("formats negative cent values correctly", () => {
    expect(formatMoney(-500)).toBe("$-5.00");
  });

  it("throws on non-finite input", () => {
    expect(() => formatMoney(NaN)).toThrow();
    expect(() => formatMoney(Infinity)).toThrow();
    expect(() => formatMoney(-Infinity)).toThrow();
  });
});
