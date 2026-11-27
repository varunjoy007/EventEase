
const express = require("express");

const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Admin - Create Event
router.post("/", protect, adminOnly, createEvent);

// Students and Admin - View All Events
router.get("/", protect, getAllEvents);

// Students and Admin - View One Event
router.get("/:id", protect, getEventById);

// Admin - Update Event
router.put("/:id", protect, adminOnly, updateEvent);

// Admin - Delete Event
router.delete("/:id", protect, adminOnly, deleteEvent);

module.exports = router;
