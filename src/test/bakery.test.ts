import { describe, expect, it } from "vitest";
import { filterProducts, changeQuantity, cartCount, cartTotal } from "@/lib/bakery";

describe("SweetSpot menu", () => {
  it.each(["Cakes", "Cupcakes", "Brownies", "Cookies"])("filters %s products", (category) => {
    const matches = filterProducts("", category);
    expect(matches).toHaveLength(1);
    expect(matches[0]?.category).toBe(category);
  });
  it("searches products ignoring case and surrounding spaces", () => { expect(filterProducts("  TRUFFLE  ", "All").map((p) => p.name)).toEqual(["Chocolate Truffle Cake"]); });
  it("combines search and category", () => { expect(filterProducts("truffle", "Cookies")).toHaveLength(0); });
  it("adds repeated products to the cart counter", () => { const cart = changeQuantity(changeQuantity({}, "truffle", 1), "truffle", 1); expect(cartCount(cart)).toBe(2); });
  it("calculates totals using the supplied prices", () => { expect(cartTotal({ truffle: 1, cupcakes: 1, brownies: 1, cookies: 1 })).toBe(1230); });
  it("never removes below zero", () => { expect(changeQuantity({}, "cookies", -1)["cookies"]).toBe(0); });
});