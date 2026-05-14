# Test Cases Documentation

This document outlines all the test cases implemented for the `replaceDogWithCat` utility and the `/replace` API endpoint.

## Unit Tests (`tests/unit/replacer-util.test.ts`)

These tests cover the core functionality of the `replaceDogWithCat` function.

1. **replaces a single string value**
   - Input: `"dog"`
   - Expected: `"cat"`, replacementsDone: 1

2. **mutates only JSON values, not object keys**
   - Input: `{ dog: "dog", dogKey: { dog: "dog" }, other: "dog" }`
   - Expected: `{ dog: "cat", dogKey: { dog: "cat" }, other: "cat" }`, keys unchanged, replacementsDone: 3

3. **returns no replacements when maxReplacements is zero**
   - Input: `{ a: "dog", b: ["dog"] }`, maxReplacements: 0
   - Expected: `{ a: "dog", b: ["dog"] }`, replacementsDone: 0

4. **does not mutate the original input object**
   - Input: `{ a: "dog", b: ["dog", { c: "dog" }] }`
   - Expected: Original object unchanged, result: `{ a: "cat", b: ["cat", { c: "cat" }] }`, replacementsDone: 3

5. **preserves non-string JSON values**
   - Input: `{ a: "dog", b: 0, c: true, d: null, e: ["dog", false] }`
   - Expected: `{ a: "cat", b: 0, c: true, d: null, e: ["cat", false] }`, replacementsDone: 2

6. **replaces nested string values in objects and arrays**
   - Input: `{ a: "dog", b: ["dog", { c: "dog" }] }`
   - Expected: `{ a: "cat", b: ["cat", { c: "cat" }] }`, replacementsDone: 3

7. **honors maxReplacements limit**
   - Input: `["dog", "dog", "dog"]`, maxReplacements: 2
   - Expected: `["cat", "cat", "dog"]`, replacementsDone: 2

8. **leaves non-exact dog strings untouched**
   - Input: `["dog", "puppy", "doggy"]`
   - Expected: `["cat", "puppy", "doggy"]`, replacementsDone: 1

## Integration Tests (`tests/integration/replace-route.test.ts`)

These tests cover the `/replace` POST endpoint behavior.

1. **replaces all dog values in the request body**
   - Request: POST `/replace` with body `{ a: "dog", b: ["dog", { c: "dog" }] }`
   - Expected: Status 200, response: `{ success: true, replacementsDone: 3, result: { a: "cat", b: ["cat", { c: "cat" }] } }`

2. **honors maxReplacements query parameter**
   - Request: POST `/replace?maxReplacements=2` with body `{ items: ["dog", "dog", "dog"] }`
   - Expected: Status 200, response: `{ success: true, replacementsDone: 2, result: { items: ["cat", "cat", "dog"] } }`

3. **handles zero maxReplacements by leaving dog values unchanged**
   - Request: POST `/replace?maxReplacements=0` with body `{ items: ["dog", "dog"] }`
   - Expected: Status 200, response: `{ success: true, replacementsDone: 0, result: { items: ["dog", "dog"] } }`

4. **returns 400 for invalid JSON payload**
   - Request: POST `/replace` with invalid JSON body `'{"a":"dog"'`
   - Expected: Status 400, response: `{ success: false, message: "Invalid JSON payload" }`

5. **returns the original structure when no dog values are present**
   - Request: POST `/replace` with body `{ message: "puppy", nested: { value: "doggy" } }`
   - Expected: Status 200, response: `{ success: true, replacementsDone: 0, result: { message: "puppy", nested: { value: "doggy" } } }`