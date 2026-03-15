const express = require('express');
const r = express.Router();
const { getMessages, sendMessage, deleteMessage } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');
r.get('/:userId', protect, getMessages);
r.post('/', protect, sendMessage);
r.delete('/:id', protect, deleteMessage);
module.exports = r;
