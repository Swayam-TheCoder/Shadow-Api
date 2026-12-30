import { describe, expect, it } from "vitest";
import { apiDefinitionSchema } from "../src/schemas/api-definition.js";

describe("apiDefinitionSchema", () => {
  it("should accept a valid API definition", () => {
    const result = apiDefinitionSchema.safeParse({
      name: "Get Users",
      method: "GET",
      path: "/users",
      statusCode: 200,
      responseBody: [{ id: 1, name: "Test User" }],
    });

    expect(result.success).toBe(true);
  });

  it("should reject an invalid HTTP method", () => {
    const result = apiDefinitionSchema.safeParse({
      name: "Get Users",
      method: "INVALID",
      path: "/users",
      statusCode: 200,
      responseBody: [],
    });

    expect(result.success).toBe(false);
  });
});
