
const Incident = require("../models/incident");

// Create a new incident
const createIncident = async (req, res, next) => {
  try {
    const { title, description, severity, category } = req.body;

    const incident = await Incident.create({
      title,
      description,
      severity,
      category
    });

    res.status(201).json({
      success: true,
      message: "Incident created successfully",
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

// Get all incidents
const getIncidents = async (req, res, next) => {
  try {
    const incidents = await Incident.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: incidents.length,
      data: incidents
    });
  } catch (error) {
    next(error);
  }
};

// Get one incident by ID
const getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

// Update an incident
const updateIncident = async (req, res, next) => {
  try {
    const allowedFields = [
      "title",
      "description",
      "severity",
      "status",
      "category"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update"
      });
    }

    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Incident updated successfully",
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

// Delete an incident
const deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Incident deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident
};
