
const request = require("supertest");
const app = require("../app");
const errorMiddleware = require("../middleware/errorMiddleware");

describe("SecureTrack API", () => {
  test("GET / should return API welcome message", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Welcome to SecureTrack API");
    expect(response.body.status).toBe("Server running successfully");
  });

  test("GET unknown route should return 404", async () => {
    const response = await request(app).get("/unknown-route");

    expect(response.statusCode).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("API route not found");
  });

  test("GET incidents without token should return 401", async () => {
    const response = await request(app).get("/api/incidents");

    expect(response.statusCode).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Not authorized. Please log in.");
  });

  test("should handle MongoDB duplicate key errors with 409", () => {
    const err = {
      code: 11000,
      keyValue: { email: "test@example.com" },
      message: "Duplicate key error"
    };

    const req = {};
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    errorMiddleware(err, req, res, jest.fn());

    expect(res.status).toHaveBeenCalledWith(409);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "email already exists"
    });
  });
});
