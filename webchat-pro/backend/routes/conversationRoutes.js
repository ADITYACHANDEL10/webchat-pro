const express = require('express');
const r = express.Router();
const { getConversations, createConversation } = require('../controllers/conversationController');
const { protect } = require('../middleware/authMiddleware');
r.get('/', protect, getConversations);
r.post('/', protect, createConversation);
module.exports = r;
