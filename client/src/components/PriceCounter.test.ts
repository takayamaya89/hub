import { describe, expect, it } from "vitest";
import { formatPrice } from "./PriceCounter";

describe("formatPrice", () => {
  it("formats tariff values with Russian thousands grouping", () => {
    expect(formatPrice(2000)).toBe("2 000");
    expect(formatPrice(14400)).toBe("14 400");
  });
});
