
jest.mock("../models/user", () => ({
  findById: jest.fn()
}));

const jwt = require("jsonwebtoken");
const User = require("../models/user");
const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

describe("Authentication Middleware", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    jest.clearAllMocks();

    req = {
      headers: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    next = jest.fn();

    process.env.JWT_SECRET = "test-secret-for-jest-only";
  });

  test("should reject requests without a token", async () => {
    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test("should reject invalid JWT tokens", async () => {
    req.headers.authorization = "Bearer invalid-token";

    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Invalid or expired token"
    });
  });

  test("should reject expired JWT tokens", async () => {
    const token = jwt.sign(
      { id: "test-user-id" },
      process.env.JWT_SECRET,
      { expiresIn: -1 }
    );

    req.headers.authorization = "Bearer " + token;

    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Invalid or expired token"
    });
  });

  test("should authenticate a user with a valid token", async () => {
    const mockUser = {
      _id: "test-user-id",
      role: "Analyst"
    };

    const token = jwt.sign(
      { id: "test-user-id" },
      process.env.JWT_SECRET
    );

    req.headers.authorization = "Bearer " + token;
    User.findById.mockResolvedValue(mockUser);

    await protect(req, res, next);

    expect(req.user).toEqual(mockUser);
    expect(next).toHaveBeenCalled();
  });

  test("should reject token when user account does not exist", async () => {
    const token = jwt.sign(
      { id: "deleted-user-id" },
      process.env.JWT_SECRET
    );

    req.headers.authorization = "Bearer " + token;
    User.findById.mockResolvedValue(null);

    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test("should deny Analyst access to Admin-only routes", () => {
    req.user = { role: "Analyst" };

    authorizeRoles("Admin")(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  test("should allow Admin access to Admin-only routes", () => {
    req.user = { role: "Admin" };

    authorizeRoles("Admin")(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });
});
