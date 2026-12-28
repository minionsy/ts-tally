import { describe, expect, it } from "vitest";
import { formatMoney } from "./formatMoney.js";

describe("formatMoney", () => {
  it("formats whole dollars", () => {
    expect(formatMoney(1000)).toBe("$10.00");
    expect(formatMoney(50000)).toBe("$500.00");
  });

  it("formats cents correctly", () => {
    expect(formatMoney(1234)).toBe("$12.34");
    expect(formatMoney(5)).toBe("$0.05");
    expect(formatMoney(99)).toBe("$0.99");
  });

  it("formats zero", () => {
    expect(formatMoney(0)).toBe("$0.00");
  });

  it("formats negative amounts", () => {
    expect(formatMoney(-300)).toBe("-$3.00");
    expect(formatMoney(-1234)).toBe("-$12.34");
  });
});
