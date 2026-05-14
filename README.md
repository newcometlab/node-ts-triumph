# Node-TS Triumph

A simple Node.js TypeScript application that provides an API to replace all occurrences of "dog" with "cat" in JSON payloads.

## Installation

```bash
npm install
```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

### Testing
```bash
npm test
```

## API

### POST /replace

Replaces all string values equal to "dog" with "cat" in the JSON request body.

- **Query Parameters**:
  - `maxReplacements` (optional): Maximum number of replacements to perform (default: unlimited)

- **Request Body**: Any valid JSON object or array

- **Response**:
  - `200`: `{ success: true, replacementsDone: number, result: JsonValue }`
  - `400`: `{ success: false, message: "Invalid JSON payload" }`

Example:
```bash
curl -X POST http://localhost:3000/replace \
  -H "Content-Type: application/json" \
  -d '{"a": "dog", "b": ["dog", {"c": "dog"}]}'
```

Response:
```json
{
  "success": true,
  "replacementsDone": 3,
  "result": {
    "a": "cat",
    "b": ["cat", {"c": "cat"}]
  }
}
```

## Assumptions

- Input JSON is well-formed; invalid JSON results in a 400 error.
- "dog" matching is case-sensitive and exact (e.g., "Dog" or "doggy" are not replaced).
- JSON structures are not excessively deep (recursion is used without depth limits).
- The application runs in a Node.js environment with sufficient memory for typical payloads.
- No authentication or authorization is required for the API.

## Trade-offs

- **Recursive Traversal**: Simple and straightforward, but could cause stack overflow for very deep JSON structures. Iterative approaches exist but add complexity.
- **Value-Only Replacement**: Only string values are replaced, preserving object keys. This maintains data structure integrity but limits flexibility if key replacement were needed.
- **No Input Validation Beyond JSON Parsing**: Relies on Express's built-in JSON middleware. More robust validation (e.g., schema-based) would improve reliability but increase overhead.
- **Synchronous Processing**: Entire JSON is processed in memory. Suitable for small payloads; large ones might benefit from streaming, but that complicates the API.
- **Test Framework Choice**: Vitest provides fast unit testing, but integration tests with supertest add some overhead. Comprehensive coverage is prioritized over minimalism.

## What I Would Do With More Time

- **Enhanced Error Handling**: Add detailed error messages, logging (e.g., Winston), and graceful degradation for edge cases like circular references.
- **Input Validation**: Implement schema validation using libraries like Zod or Joi to ensure input conforms to expected structures.
- **Performance Optimizations**: For large JSON payloads, consider streaming parsers (e.g., JSONStream) or asynchronous processing to avoid blocking the event loop.
- **Security**: Add rate limiting, input size limits, and sanitization to prevent abuse.
- **Configuration**: Make replacement strings configurable via environment variables or config files.
- **API Enhancements**: Add API versioning, OpenAPI/Swagger documentation, and support for custom replacement rules.
- **Testing Expansion**: Introduce property-based testing (e.g., fast-check), fuzzing, and end-to-end tests with tools like Playwright.
- **CI/CD**: Set up automated testing, linting, and deployment pipelines.
- **Monitoring**: Integrate metrics collection (e.g., Prometheus) and health checks.
- **Code Quality**: Add more linters, pre-commit hooks, and code coverage reporting.