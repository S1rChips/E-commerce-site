const Ticket = require('../models/Ticket');

exports.create = async (req, res) => {
  try {
    const ticket = new Ticket({
      user: req.user.id,
      subject: req.body.subject,
      messages: [{ sender: 'user', content: req.body.message }]
    });
    await ticket.save();
    res.status(201).json(ticket);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getUserTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.user.id });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addMessage = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'تیکت یافت نشد' });
    ticket.messages.push({ sender: req.body.sender || 'user', content: req.body.content });
    await ticket.save();
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.closeTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, { status: 'closed' }, { new: true });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};