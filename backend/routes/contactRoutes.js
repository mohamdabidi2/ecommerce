const express = require('express');
const router = express.Router();
const { submitContactForm, getContactMessages, deleteContactMessage } = require('../controllers/contactController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .post(submitContactForm)
    .get(protect, admin, getContactMessages);

router.route('/:id')
    .delete(protect, admin, deleteContactMessage);

module.exports = router;
