jest.mock("../models/incident", () => ({
  create: jest.fn(),
  find: jest.fn(),
  findById: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findByIdAndDelete: jest.fn()
}));

jest.mock("../middleware/authMiddleware", () => ({
  protect: (req, res, next) => {
    req.user = { id: "test-user-id", role: "Admin" };
    next();
  },
  authorizeRoles: () => (req, res, next) => next()
}));

const request = require("supertest");
const app = require("../app");
const Incident = require("../models/incident");

describe("Incident API", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const sampleIncident = {
    _id: "incident-test-id",
    title: "Suspicious Login Activity",
    description: "Multiple failed login attempts",
    severity: "High",
    status: "Open",
    category: "Unauthorized Access"
  };

  test("should create an incident", async () => {
    Incident.create.mockResolvedValue(sampleIncident);

    const response = await request(app)
      .post("/api/incidents")
      .send({
        title: "Suspicious Login Activity",
        description: "Multiple failed login attempts",
        severity: "High",
        category: "Unauthorized Access"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.title).toBe(sampleIncident.title);
  });

  test("should return all incidents", async () => {
    Incident.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue([sampleIncident])
    });

    const response = await request(app).get("/api/incidents");

    expect(response.statusCode).toBe(200);
    expect(response.body.count).toBe(1);
    expect(response.body.data).toHaveLength(1);
  });

  test("should return one incident by ID", async () => {
    Incident.findById.mockResolvedValue(sampleIncident);

    const response = await request(app)
      .get("/api/incidents/incident-test-id");

    expect(response.statusCode).toBe(200);
    expect(response.body.data.title).toBe(sampleIncident.title);
  });

  test("should return 404 when incident does not exist", async () => {
    Incident.findById.mockResolvedValue(null);

    const response = await request(app)
      .get("/api/incidents/incident-test-id");

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Incident not found");
  });

  test("should update an incident", async () => {
    Incident.findByIdAndUpdate.mockResolvedValue({
      ...sampleIncident,
      severity: "Critical"
    });

    const response = await request(app)
      .put("/api/incidents/incident-test-id")
      .send({ severity: "Critical" });

    expect(response.statusCode).toBe(200);
    expect(response.body.data.severity).toBe("Critical");
    expect(Incident.findByIdAndUpdate).toHaveBeenCalledWith(
      "incident-test-id",
      { severity: "Critical" },
      { new: true, runValidators: true }
    );
  });

  test("should reject update without valid fields", async () => {
    const response = await request(app)
      .put("/api/incidents/incident-test-id")
      .send({ unknownField: "test" });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      "No valid fields provided for update"
    );
  });

  test("should delete an incident", async () => {
    Incident.findByIdAndDelete.mockResolvedValue(sampleIncident);

    const response = await request(app)
      .delete("/api/incidents/incident-test-id");

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Incident deleted successfully");
  });

  test("should return 404 when deleting a missing incident", async () => {
    Incident.findByIdAndDelete.mockResolvedValue(null);

    const response = await request(app)
      .delete("/api/incidents/incident-test-id");

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Incident not found");
  });
});
