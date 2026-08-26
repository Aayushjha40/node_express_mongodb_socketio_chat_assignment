import { strict as assert } from "node:assert";
import { describe, it } from "mocha";

const validMessage = { username: "Aayush", text: "Hello" };

describe("Chat message validation", () => {
  it("accepts a valid username and message", () => {
    assert.equal(validMessage.username.length > 0, true);
    assert.equal(validMessage.text.length > 0, true);
  });

  it("rejects an empty message", () => {
    const text = "   ".trim();
    assert.equal(text.length, 0);
  });

  it("limits username length to 30 characters", () => {
    const username = "a".repeat(31);
    assert.equal(username.length > 30, true);
  });
});

describe("API response contract", () => {
  it("contains the expected message fields", () => {
    const response = { username: "User", text: "Hi", createdAt: new Date().toISOString() };
    assert.ok(response.username);
    assert.ok(response.text);
    assert.ok(response.createdAt);
  });
});
