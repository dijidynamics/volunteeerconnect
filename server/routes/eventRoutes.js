const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

const generateEventId = require('../utils/generateEventId');
const multer = require('multer');
const path= require('path');
// Generate custom eventId (e.g., EVT-<timestamp>)
const newEventId = `EVT-${Date.now()}`;
const { v4: uuidv4 } = require('uuid'); // ✅ Install uuid package

//set storage engine
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // Folder to store images
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); // unique filename
    }
})
const upload = multer({ dest: 'uploads/' }); // save in uploads folder

//const upload = multer({ storage: storage });

// ✅ Create Event (POST /api/events)
//router.post('/', async (req, res) => {
//  try {
//    const {
  //    title,
//      description,
 //     date,
  //    time,
  //    rsvpDeadline,
    // bannerImage,
  //    guestLimit,
  //    address,
   //   createdByEmail,
    //  createdBy
  //  } = req.body;

   // const eventId = generateEventId();

        // Get uploaded image filename
  //  const bannerImage = req.file ? req.file.filename : '';

 //   const newEvent = new Event({
    //  eventId,
   //   title,
   //   description,
   //   date,
    //  time,
   //   rsvpDeadline,
   //  bannerImage,
   //   guestLimit,
   //   address,
   //   createdByEmail,
    //  createdBy
   // });

//    await newEvent.save();

//    res.status(201).json({
//      message: 'Event created successfully',
//      event: newEvent
//    });
//  } catch (err) {
  //  console.error('Error creating event:', err.message);
//    res.status(500).json({ message: 'Server error' });
////  }
//});


router.post('/create', upload.single('bannerImage'), async (req, res) => {
  try {
    console.log("Uploaded file:", req.file); // ✅ Debug
    console.log("Request body:", req.body);

    const bannerImage = req.file ? req.file.filename : null;
    if (!bannerImage) {
      return res.status(400).json({ message: 'Banner image is required' });
    }

      // ✅ Generate unique Event ID before creating the event
    const newEventId = uuidv4(); // Example: "a1b2c3d4-e5f6-7g8h-9i10"

    const newEvent = new Event({
      eventId: newEventId,  // ✅ Custom event ID
      title: req.body.title,
      description: req.body.description,
      date: req.body.date,
      time: req.body.time,
      rsvpDeadline: req.body.rsvpDeadline,
      bannerImage: bannerImage, // ✅ Now from file
      guestLimit: req.body.guestLimit,
      address: req.body.address,
      createdByEmail: req.body.createdByEmail,
      createdBy: req.body.createdBy
    });

    await newEvent.save();
    res.status(201).json({ message: 'Event created successfully', event: newEvent });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating event' });
  }
});



// ✅ Get All Events (GET /api/events)
router.get('/', async (req, res) => {
  try {
    const { createdBy } = req.query; // coming from frontend
    const filter = {};
    if (req.query.createdBy) {
      filter.createdByEmail = req.query.createdBy; // ✅ support filtering
    }    
    const events = await Event.find().sort({ date: 1 }); // Sort by date (upcoming first)
    res.json(events);
  } catch (error) {
    console.error('Error fetching events:', error.message);
    res.status(500).json({ message: 'Server Error' });
  }
});

router.get('/eventlist/:email', async (req, res) => {
  try {
    const { email } = req.params;
    const events = await Event.find({ createdByEmail: email }, 'title eventId'); 
    // Only return name & ID
    res.status(200).json(events);
  } catch (err) {
    console.error('Error fetching events:', err);
    res.status(500).json({ message: 'Server error' });
  }
});



// ✅ Get Single Event by eventId
router.get('/:eventId', async (req, res) => {
  try {
    const { eventId } = req.params;
    const event = await Event.findOne({ eventId });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json(event);
  } catch (error) {
    console.error("Error fetching event:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
