const Contact = require('../models/Contact');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
const submitContactForm = async (req, res) => {
    const { name, email, message } = req.body;

    const contact = new Contact({ name, email, message });
    const createdContact = await contact.save();

    // TODO: Send email notification to admin

    res.status(201).json({ message: 'Message sent successfully' });
};

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private/Admin
const getContactMessages = async (req, res) => {
    const messages = await Contact.find({}).sort({ createdAt: -1 });
    res.json(messages);
};

// @desc    Delete a contact message
// @route   DELETE /api/contact/:id
// @access  Private/Admin
const deleteContactMessage = async (req, res) => {
    const message = await Contact.findById(req.params.id);

    if (message) {
        await Contact.deleteOne({ _id: message._id });
        res.json({ message: 'Message removed' });
    } else {
        res.status(404);
        throw new Error('Message not found');
    }
};

module.exports = {
    submitContactForm,
    getContactMessages,
    deleteContactMessage
};
