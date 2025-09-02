const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  eventId: { type: String, required: true, unique: true }, // Custom event ID
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  rsvpDeadline: { type: Date, required: true },
  bannerImage: { type: String, required: true },
  guestLimit: { type: Number, required: true },
  address: { type: String, required: true },
  createdByEmail: { type: String, required: true },
   googleMapUrl: { type: String }, // ✅ Added
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

module.exports = mongoose.model('Event', eventSchema);
