
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

// Routes
const incidentRoutes = require("./routes/incidentRoutes");
const authRoutes = require("./routes/authRoutes");

// Error middleware
const errorMiddleware = require("./middleware/errorMiddleware");

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
  })
);

// Parse JSON requests
app.use(express.json({ limit: "10kb" }));

// Test API route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to SecureTrack API",
    status: "Server running successfully"
  });
});

// API routes
app.use("/api/incidents", incidentRoutes);
app.use("/api/auth", authRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// Centralized error handler (must be last)
app.use(errorMiddleware);

// Export app
module.exports = app;
