const express = require('express');
const r = express.Router();
const { getUsers, searchUsers, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
r.get('/', protect, getUsers);
r.get('/search', protect, searchUsers);
r.put('/profile', protect, updateProfile);
module.exports = r;
