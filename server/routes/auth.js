const express = require('express');
const User = require('../models/User')
const Event = require('../models/Event');
const router = express.Router();

// Save user after Google login
router.post('/save-user', async (req, res) => {
  const { googleId, name, email, picture } = req.body;

  try {
    let user = await User.findOne({ googleId });
    if (!user) {
      // If no user exists, create a new one
    //  const isFirstUser = await User.countDocuments() === 0; // First user gets 'admin' role
      const role = 'admin'  // Assign role based on the first user

      user = new User({ googleId, name, email, picture, role });
      await user.save();
    }

    res.status(200).json(user); // Respond with the saved user info
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err });
  }
});

module.exports = router;