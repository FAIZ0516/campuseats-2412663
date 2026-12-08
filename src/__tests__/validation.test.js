import { describe, it, expect } from "vitest";
import { validateCheckout } from "../validation.js";

// Unit tests: a pure function, so no rendering is needed.
describe("validateCheckout", () => {
  it("accepts a complete, valid order", () => {
    expect(
      validateCheckout({
        name: "Aisyah",
        mahallah: "Aminah",
        pickupTime: "12:30",
      }),
    ).toEqual({});
  });

  it("reports every missing field", () => {
    const errors = validateCheckout({ name: "", mahallah: "", pickupTime: "" });
    expect(Object.keys(errors)).toEqual(["name", "mahallah", "pickupTime"]);
  });

  it("rejects a pickup time outside opening hours", () => {
    const errors = validateCheckout({
      name: "Aisyah",
      mahallah: "Aminah",
      pickupTime: "23:15",
    });
    expect(errors.pickupTime).toMatch(/between/);
  });

  it("accepts the first and the last pickup time (07:00 and 22:00)", () => {
    const order = { name: "Aisyah", mahallah: "Aminah" };
    expect(validateCheckout({ ...order, pickupTime: "07:00" })).toEqual({});
    expect(validateCheckout({ ...order, pickupTime: "22:00" })).toEqual({});
  });
});
