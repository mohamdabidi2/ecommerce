const express = require('express');
const router = express.Router();
const { getPageBySlug, updatePageContent, getAllPages } = require('../controllers/pageController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', protect, admin, getAllPages);
router.get('/:slug', getPageBySlug);
router.put('/:slug', protect, admin, updatePageContent);

module.exports = router;
