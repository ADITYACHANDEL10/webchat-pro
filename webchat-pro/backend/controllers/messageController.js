const Message = require('../models/Message');
const Conversation = require('../models/Conversation');

const getMessages = async (req, res) => {
  try {
    const { userId } = req.params;
    const conv = await Conversation.findOne({
      participants: { $all: [req.user._id, userId] },
    });
    if (!conv) return res.json([]);
    const messages = await Message.find({ conversationId: conv._id, isDeleted: false })
      .sort({ createdAt: 1 });
    // Mark as read
    await Message.updateMany(
      { conversationId: conv._id, receiverId: req.user._id, isRead: false },
      { isRead: true }
    );
    res.json(messages);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const sendMessage = async (req, res) => {
  try {
    const { receiverId, content } = req.body;
    let conv = await Conversation.findOne({
      participants: { $all: [req.user._id, receiverId] },
    });
    if (!conv) {
      conv = await Conversation.create({ participants: [req.user._id, receiverId] });
    }
    const message = await Message.create({
      conversationId: conv._id,
      senderId: req.user._id,
      receiverId,
      content,
    });
    await Conversation.findByIdAndUpdate(conv._id, {
      lastMessage: content,
      lastMessageAt: new Date(),
    });
    // Emit via socket
    req.io.emit('message:receive', { ...message.toObject(), senderName: req.user.name });
    res.status(201).json(message);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const deleteMessage = async (req, res) => {
  try {
    await Message.findByIdAndUpdate(req.params.id, { isDeleted: true });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

module.exports = { getMessages, sendMessage, deleteMessage };
