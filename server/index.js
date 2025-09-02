const express = require('express');
/* express – Loads the Express framework (used to build APIs) */
const mongoose = require('mongoose');
/* mongoose – Connects your app to a MongoDB database */
const cors = require('cors');
/* cors – Enables Cross-Origin Resource Sharing (frontend & backend) */
const app = express();
/* Initializes an instance of an Express application */
app.use(cors());
/* app.use(cors()) – Allows requests from your frontend 
(even from different ports) */
app.use(express.json());
/* app.use(express.json()) – Parses JSON data in incoming requests 
(e.g., form data) */


//import the routes
const authRoutes = require('./routes/auth');

mongoose.connect(
  'mongodb+srv://dijidynamics2024:WtHiYjlnZCRDw5Rx@' +
  'evmdb.8l73c.mongodb.net/Gathero?retryWrites=true&w=majority'
)
  .then(() => {
    console.log("✅ Connected to MongoDB");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

  // Use routes
  app.use('/api/auth', authRoutes);

  //event details
  const eventRoutes = require('./routes/eventRoutes');
  app.use('/api/events', eventRoutes)
  app.use('/uploads', express.static('uploads'));

  const bookingRoutes = require('./routes/bookingRoutes');
  app.use('/api/bookings', bookingRoutes);





  // Start server
app.listen(3001, () => {
  console.log("Server is Running");
});