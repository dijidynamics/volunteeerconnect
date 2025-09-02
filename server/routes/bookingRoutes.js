const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Event = require('../models/Event')

// Create Booking
router.post('/', async (req, res) => {
  try {
    const { eventId, email, phone, comments } = req.body;

    // ✅ Check event exists
    const event = await Event.findOne({ eventId });
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const newBooking = new Booking({
      eventId,
      userEmail: email,
      userPhone: phone,
      comments,
      createdByEmail: event.createdByEmail
    });

    await newBooking.save();

    res.status(201).json({ message: "Booking successful", booking: newBooking });
  } catch (error) {
    console.error("Booking error:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
});


// GET attendance for an event (only admin/creator can view)
router.get('/attendance/:eventId', async (req, res) => {
  try {
    const { eventId } = req.params;

    // Fetch all bookings for this event
    const bookings = await Booking.find({ eventId });

    console.log("Bookings fetched:", bookings); // 🔹 debug
    res.status(200).json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// Update attendance status (only admin can update)
router.put('/attendance/:bookingId', async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { status, adminEmail } = req.body; // status = 'present' or 'absent'

    // Find booking and check if adminEmail matches createdByEmail
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.createdByEmail !== adminEmail) 
      return res.status(403).json({ message: "Not authorized" });

    booking.attendanceStatus = status;
    await booking.save();

    res.status(200).json({ message: "Attendance updated", booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;