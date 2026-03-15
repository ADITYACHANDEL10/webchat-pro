const Conversation = require('../models/Conversation');
const User = require('../models/User');

const getConversations = async (req, res) => {
  try {
    const convs = await Conversation.find({ participants: req.user._id })
      .populate('participants', '-password')
      .sort({ lastMessageAt: -1 });
    res.json(convs);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const createConversation = async (req, res) => {
  try {
    const { userId } = req.body;
    let conv = await Conversation.findOne({ participants: { $all: [req.user._id, userId] } });
    if (!conv) conv = await Conversation.create({ participants: [req.user._id, userId] });
    await conv.populate('participants', '-password');
    res.status(201).json(conv);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

module.exports = { getConversations, createConversation };
