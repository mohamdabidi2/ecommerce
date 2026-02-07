const SiteConfig = require('../models/SiteConfig');

// @desc    Get site configuration
// @route   GET /api/config
// @access  Public
const getConfig = async (req, res) => {
    try {
        let config = await SiteConfig.findOne();
        if (!config) {
            // Create default config if not exists
            config = await SiteConfig.create({});
        }
        res.json({ success: true, data: config });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Update site configuration
// @route   PUT /api/config
// @access  Private/Admin
const updateConfig = async (req, res) => {
    try {
        let config = await SiteConfig.findOne();
        if (config) {
            config.colors = req.body.colors || config.colors;
            config.fonts = req.body.fonts || config.fonts;
            config.lastUpdatedBy = req.user._id;
            const updatedConfig = await config.save();
            res.json({ success: true, data: updatedConfig });
        } else {
            const newConfig = await SiteConfig.create({
                ...req.body,
                lastUpdatedBy: req.user._id
            });
            res.json({ success: true, data: newConfig });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = {
    getConfig,
    updateConfig
};
