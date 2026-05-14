import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../src/app";

describe("POST /replace", () => {
  it("replaces all dog values in the request body", async () => {
    const response = await request(app)
      .post("/replace")
      .send({ a: "dog", b: ["dog", { c: "dog" }] })
      .set("Accept", "application/json");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      replacementsDone: 3,
      result: { a: "cat", b: ["cat", { c: "cat" }] },
    });
  });

  it("honors maxReplacements query parameter", async () => {
    const response = await request(app)
      .post("/replace?maxReplacements=2")
      .send({ items: ["dog", "dog", "dog"] })
      .set("Accept", "application/json");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      replacementsDone: 2,
      result: { items: ["cat", "cat", "dog"] },
    });
  });

  it("handles zero maxReplacements by leaving dog values unchanged", async () => {
    const response = await request(app)
      .post("/replace?maxReplacements=0")
      .send({ items: ["dog", "dog"] })
      .set("Accept", "application/json");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      replacementsDone: 0,
      result: { items: ["dog", "dog"] },
    });
  });

  it("returns 400 for invalid JSON payload", async () => {
    const response = await request(app)
      .post("/replace")
      .set("Content-Type", "application/json")
      .send('{"a":"dog"');

    expect(response.status).toBe(400);
  });

  it("returns the original structure when no dog values are present", async () => {
    const payload = { message: "puppy", nested: { value: "doggy" } };
    const response = await request(app)
      .post("/replace")
      .send(payload)
      .set("Accept", "application/json");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      replacementsDone: 0,
      result: payload,
    });
  });
});
