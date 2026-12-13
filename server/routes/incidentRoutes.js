
const express = require("express");
const router = express.Router();

const {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident
} = require("../controllers/incidentController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// All incident routes require authentication
router.use(protect);

// Incident CRUD operations
router.post("/", createIncident);
router.get("/", getIncidents);
router.get("/:id", getIncidentById);

// Only Admins can delete incidents
router.delete("/:id", authorizeRoles("Admin"), deleteIncident);

router.put("/:id", updateIncident);

module.exports = router;
