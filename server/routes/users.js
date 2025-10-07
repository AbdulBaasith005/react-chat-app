const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// simple auth middleware
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

// search users by username
router.get('/search', auth, async (req, res) => {
  try {
    const q = req.query.q || '';
    const users = await User.find({ username: { $regex: q, $options: 'i' } }).limit(20).select('username email');
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// add friend
router.post('/add-friend', auth, async (req, res) => {
  try {
    const { friendId } = req.body;
    if (!friendId) return res.status(400).json({ message: 'friendId required' });

    if (friendId === req.userId) return res.status(400).json({ message: 'Cannot add yourself' });

    const user = await User.findById(req.userId);
    const friend = await User.findById(friendId);
    if (!friend) return res.status(404).json({ message: 'User not found' });

    if (!user.friends.includes(friendId)) user.friends.push(friendId);
    if (!friend.friends.includes(req.userId)) friend.friends.push(req.userId);

    await user.save();
    await friend.save();

    res.json({ message: 'Friend added' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// get friends
router.get('/friends', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('friends', 'username email');
    res.json(user.friends || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
