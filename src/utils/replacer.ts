type JsonValue = string | number | boolean | null | JsonObject | JsonValue[];
interface JsonObject {
  [key: string]: JsonValue;
}

/**
 * Recursively replaces all occurrences of "dog" with "cat" in a JSON object.
 * Honors a maximum number of replacements if provided.
 */
export function replaceDogWithCat(
  input: JsonValue,
  maxReplacements: number = Infinity
): { result: JsonValue; replacementsDone: number } {
  let count = 0;

  function recurse(value: JsonValue): JsonValue {
    if (count >= maxReplacements) return value;

    if (typeof value === "string") {
      if (value === "dog") {
        count++;
        return "cat";
      }
      return value;
    }

    if (Array.isArray(value)) {
      return value.map(recurse);
    }

    if (value && typeof value === "object") {
      const obj: JsonObject = {};
      for (const key in value) {
        obj[key] = recurse(value[key]);
      }
      return obj;
    }

    return value;
  }

  const result = recurse(input);
  return { result, replacementsDone: count };
}