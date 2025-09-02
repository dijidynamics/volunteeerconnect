const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  eventId: {
    type: String,
    required: true,
  },
  userEmail: {
    type: String,
    required: true,
  },
  userPhone: {
    type: String,
    required: true,
  },
  comments: {
    type: String,
  },
  createdByEmail: {
    type: String, // admin email from Event model
  },
  bookedAt: {
    type: Date,
    default: Date.now,
  },
    attendanceStatus: { 
    type: String, 
    enum: ["present", "absent"], 
    default: "absent" // default to absent until marked
  },
});

module.exports = mongoose.model("Booking", bookingSchema);
