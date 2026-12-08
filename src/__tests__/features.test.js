import { describe, it, expect } from "vitest";
import { toggleFavouriteId } from "../features.js";

describe("toggleFavouriteId", () => {
  it("adds an item to an empty list", () => {
    expect(toggleFavouriteId([], "2412663-faiz-01")).toEqual([
      "2412663-faiz-01",
    ]);
  });

  it("removes an item that is already a favourite", () => {
    expect(toggleFavouriteId(["a", "b", "c"], "b")).toEqual(["a", "c"]);
  });

  it("toggling twice gives the same list back and never changes the original", () => {
    const start = ["a", "b"];
    const once = toggleFavouriteId(start, "c");
    const twice = toggleFavouriteId(once, "c");
    expect(once).toEqual(["a", "b", "c"]);
    expect(twice).toEqual(["a", "b"]);
    expect(start).toEqual(["a", "b"]); // the list passed in was not changed
  });
});
