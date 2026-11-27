
const Event = require("../models/Event");
const Registration = require("../models/Registration");

const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const studentId = req.user.id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    if (event.status !== "Upcoming") {
      return res.status(400).json({
        message: "This event is not available for registration",
      });
    }

    if (new Date(event.registrationDeadline) < new Date()) {
      return res.status(400).json({
        message: "Registration deadline has passed",
      });
    }

    if (new Date(event.eventDate) < new Date()) {
      return res.status(400).json({
        message: "This event has already started or finished",
      });
    }

    const existingRegistration = await Registration.findOne({
      student: studentId,
      event: eventId,
    });

    if (
      existingRegistration &&
      existingRegistration.status !== "Cancelled"
    ) {
      return res.status(400).json({
        message: "You have already registered for this event",
      });
    }

    const registeredCount = await Registration.countDocuments({
      event: eventId,
      status: { $in: ["Registered", "Attended"] },
    });

    if (registeredCount >= event.capacity) {
      return res.status(400).json({
        message: "Sorry, all seats are filled",
      });
    }

    let registration;

    if (existingRegistration) {
      existingRegistration.status = "Registered";
      existingRegistration.registeredAt = new Date();
      registration = await existingRegistration.save();
    } else {
      registration = await Registration.create({
        student: studentId,
        event: eventId,
      });
    }

    res.status(201).json({
      message: "Event registration successful",
      registration,
    });
  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};

const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      student: req.user.id,
      status: { $in: ["Registered", "Attended"] },
    })
      .populate("event")
      .sort({ registeredAt: -1 });

    res.status(200).json({ registrations });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch registrations",
      error: error.message,
    });
  }
};

const cancelRegistration = async (req, res) => {
  try {
    const { eventId } = req.params;

    const registration = await Registration.findOne({
      student: req.user.id,
      event: eventId,
      status: "Registered",
    });

    if (!registration) {
      return res.status(404).json({
        message: "Active registration not found",
      });
    }

    registration.status = "Cancelled";
    await registration.save();

    res.status(200).json({
      message: "Registration cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to cancel registration",
      error: error.message,
    });
  }
};

const getEventRegistrations = async (req, res) => {
  try {
    const { eventId } = req.params;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    const registrations = await Registration.find({
      event: eventId,
    })
      .populate("student", "name email studentId department")
      .sort({ registeredAt: -1 });

    res.status(200).json({
      event,
      registrations,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch event registrations",
      error: error.message,
    });
  }
};

const markAttendance = async (req, res) => {
  try {
    const { registrationId } = req.params;

    const registration = await Registration.findById(registrationId);

    if (!registration) {
      return res.status(404).json({
        message: "Registration not found",
      });
    }

    if (registration.status !== "Registered") {
      return res.status(400).json({
        message: "Only active registrations can be marked as attended",
      });
    }

    registration.status = "Attended";
    await registration.save();

    res.status(200).json({
      message: "Attendance marked successfully",
      registration,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to mark attendance",
      error: error.message,
    });
  }
};

module.exports = {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
  getEventRegistrations,
  markAttendance,
};
