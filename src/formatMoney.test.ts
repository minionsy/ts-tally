import { describe, expect, it } from "vitest";
import { formatMoney } from "./formatMoney.js";

describe("formatMoney", () => {
  it("formats positive cents into dollar strings", () => {
    expect(formatMoney(0)).toBe("$0.00");
    expect(formatMoney(5)).toBe("$0.05");
    expect(formatMoney(50)).toBe("$0.50");
    expect(formatMoney(100)).toBe("$1.00");
    expect(formatMoney(123456)).toBe("$1234.56");
  });

  it("formats negative cents correctly", () => {
    expect(formatMoney(-50)).toBe("$-0.50");
    expect(formatMoney(-1234)).toBe("$-12.34");
  });

  it("throws on non-finite input", () => {
    expect(() => formatMoney(NaN)).toThrow();
    expect(() => formatMoney(Infinity)).toThrow();
    expect(() => formatMoney(-Infinity)).toThrow();
  });
});
