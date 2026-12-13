
const request = require("supertest");
const express = require("express");
const { loginLimiter } = require("../middleware/rateLimitMiddleware");

describe("Login Rate Limiter", () => {
  let app;

  beforeEach(() => {
    app = express();

    // Apply rate limiter to a test login endpoint
    app.post("/login", loginLimiter, (req, res) => {
      res.status(200).json({
        success: true,
        message: "Login endpoint reached"
      });
    });
  });

  test("should allow login requests within the limit", async () => {
    const response = await request(app)
      .post("/login");

    expect(response.statusCode).toBe(200);
  });

  test("should block requests after exceeding the limit", async () => {
    let response;

    // Send 6 requests; the sixth should be blocked
    for (let i = 0; i < 6; i++) {
      response = await request(app).post("/login");
    }

    expect(response.statusCode).toBe(429);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe(
      "Too many login attempts. Please try again after 15 minutes."
    );
  });
});
