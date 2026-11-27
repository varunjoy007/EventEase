
const express = require("express");

const {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
  getEventRegistrations,
  markAttendance,
} = require("../controllers/registrationController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Student - Register for Event
router.post("/:eventId", protect, registerForEvent);

// Student - View My Registrations
router.get("/my-events", protect, getMyRegistrations);

// Student - Cancel Registration
router.delete("/:eventId", protect, cancelRegistration);

// Admin - View Event Registrations
router.get(
  "/event/:eventId",
  protect,
  adminOnly,
  getEventRegistrations
);

// Admin - Mark Attendance
router.put(
  "/attendance/:registrationId",
  protect,
  adminOnly,
  markAttendance
);

module.exports = router;
