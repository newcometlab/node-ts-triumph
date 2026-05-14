import { describe, it, expect } from "vitest";
import { replaceDogWithCat } from "../../src/utils/replacer";

const isObject = (value: any): value is object => value !== null && typeof value === 'object';

describe("replaceDogWithCat", () => {
  it("replaces a single string value", () => {
    const { result, replacementsDone } = replaceDogWithCat("dog");
    expect(result).toBe("cat");
    expect(replacementsDone).toBe(1);
  });

  it("mutates only JSON values, not object keys", () => {
    const input = { dog: "dog", dogKey: { dog: "dog" }, other: "dog" };
    const { result, replacementsDone } = replaceDogWithCat(input);

    expect(result).toEqual({ dog: "cat", dogKey: { dog: "cat" }, other: "cat" });
    expect(isObject(result)).toBe(true);
    if (isObject(result)) {
      expect(Object.keys(result)).toEqual(["dog", "dogKey", "other"]);
      expect(replacementsDone).toBe(3);
    }
  });

  it("returns no replacements when maxReplacements is zero", () => {
    const input = { a: "dog", b: ["dog"] };
    const { result, replacementsDone } = replaceDogWithCat(input, 0);
    expect(result).toEqual({ a: "dog", b: ["dog"] });
    expect(replacementsDone).toBe(0);
  });

  it("does not mutate the original input object", () => {
    const input = { a: "dog", b: ["dog", { c: "dog" }] };
    const snapshot = JSON.stringify(input);

    const { result, replacementsDone } = replaceDogWithCat(input);

    expect(result).toEqual({ a: "cat", b: ["cat", { c: "cat" }] });
    expect(replacementsDone).toBe(3);
    expect(JSON.stringify(input)).toBe(snapshot);
  });

  it("preserves non-string JSON values", () => {
    const input = { a: "dog", b: 0, c: true, d: null, e: ["dog", false] };
    const { result, replacementsDone } = replaceDogWithCat(input);

    expect(result).toEqual({ a: "cat", b: 0, c: true, d: null, e: ["cat", false] });
    expect(replacementsDone).toBe(2);
  });

  it("replaces nested string values in objects and arrays", () => {
    const input = { a: "dog", b: ["dog", { c: "dog" }] };
    const { result, replacementsDone } = replaceDogWithCat(input);
    expect(result).toEqual({ a: "cat", b: ["cat", { c: "cat" }] });
    expect(replacementsDone).toBe(3);
  });

  it("honors maxReplacements limit", () => {
    const input = ["dog", "dog", "dog"];
    const { result, replacementsDone } = replaceDogWithCat(input, 2);
    expect(result).toEqual(["cat", "cat", "dog"]);
    expect(replacementsDone).toBe(2);
  });

  it("leaves non-exact dog strings untouched", () => {
    const input = ["dog", "puppy", "doggy"];
    const { result, replacementsDone } = replaceDogWithCat(input);
    expect(result).toEqual(["cat", "puppy", "doggy"]);
    expect(replacementsDone).toBe(1);
  });
});