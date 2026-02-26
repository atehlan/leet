import { describe, it, expect } from "vitest";
import { twoSum } from "./solution";

describe("twoSum", () => {
  it("returns indices for example 1", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  it("returns indices for example 2", () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });

  it("returns indices for example 3", () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });

  it("returns undefined when no solution is found", () => {
    expect(twoSum([1, 2, 3], 7)).toBeUndefined();
  });
});
