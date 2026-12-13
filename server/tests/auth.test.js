jest.mock("../models/user", () => ({
  findOne: jest.fn(),
  create: jest.fn()
}));

jest.mock("bcryptjs", () => ({
  compare: jest.fn()
}));

const request = require("supertest");
const app = require("../app");
const User = require("../models/user");
const bcrypt = require("bcryptjs");

describe("Authentication API", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Registration tests

  test("should register a new user successfully", async () => {
    User.findOne.mockResolvedValue(null);

    User.create.mockResolvedValue({
      _id: "test-user-id",
      name: "Test User",
      email: "test@example.com",
      role: "Analyst"
    });

    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "Password@123"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.role).toBe("Analyst");
  });

  test("should reject duplicate email registration", async () => {
    User.findOne.mockResolvedValue({
      email: "test@example.com"
    });

    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "Password@123"
      });

    expect(response.statusCode).toBe(409);
    expect(response.body.message).toBe("Email is already registered");
  });

  test("should reject registration with missing fields", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test("should reject invalid email format", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "invalid-email",
        password: "Password@123"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      "Please provide a valid email address"
    );
  });

  test("should reject password shorter than 8 characters", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "12345"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      "Password must be at least 8 characters"
    );
  });

  test("should reject name shorter than 2 characters", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "A",
        email: "test@example.com",
        password: "Password@123"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      "Name must contain at least 2 characters"
    );
  });

  // Login tests

  test("should reject login with incorrect password", async () => {
    const mockUser = {
      _id: "test-user-id",
      email: "test@example.com",
      password: "hashed-password",
      role: "Analyst"
    };

    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue(mockUser)
    });

    bcrypt.compare.mockResolvedValue(false);

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "WrongPassword123"
      });

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe("Invalid email or password");
  });

  test("should reject login when credentials are missing", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test("should reject invalid email format during login", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "invalid-email",
        password: "Password@123"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      "Please provide a valid email address"
    );
  });

  test("should reject non-string login credentials", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: 12345,
        password: "Password@123"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      "Email and password are required"
    );
  });
});
