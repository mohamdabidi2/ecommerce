const Page = require('../models/Page');

// @desc    Get page content by slug
// @route   GET /api/pages/:slug
// @access  Public
exports.getPageBySlug = async (req, res) => {
    try {
        const page = await Page.findOne({ slug: req.params.slug });
        if (!page) {
            return res.status(404).json({ success: false, message: 'Page not found' });
        }
        res.status(200).json({ success: true, data: page });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Update page content
// @route   PUT /api/pages/:slug
// @access  Private/Admin
exports.updatePageContent = async (req, res) => {
    try {
        let page = await Page.findOne({ slug: req.params.slug });

        const updateData = {
            title: req.body.title,
            content: req.body.content,
            lastUpdatedBy: req.user._id
        };

        if (!page) {
            // Create if not exists
            page = await Page.create({
                slug: req.params.slug,
                ...updateData
            });
        } else {
            page = await Page.findOneAndUpdate(
                { slug: req.params.slug },
                updateData,
                { new: true, runValidators: true }
            );
        }

        res.status(200).json({ success: true, data: page });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get all pages list
// @route   GET /api/pages
// @access  Private/Admin
exports.getAllPages = async (req, res) => {
    try {
        const pages = await Page.find().select('slug title updatedAt');
        res.status(200).json({ success: true, data: pages });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
