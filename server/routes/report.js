// routes/report.js
const express = require("express");
const router = express.Router();
const Attendee = require("../models/Attendee");

// Get attendees for an event
router.get("/:eventId", async (req, res) => {
  try {
    const attendees = await Attendee.find({ eventId: req.params.eventId });
    res.json(attendees);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch report" });
  }
});

module.exports = router;
