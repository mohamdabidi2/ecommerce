const mongoose = require('mongoose');

const siteConfigSchema = new mongoose.Schema({
    colors: {
        primary: { type: String, default: '#E95A21' },
        secondary: { type: String, default: '#FF8A00' },
        accent: { type: String, default: '#F2C94C' },
        dark: { type: String, default: '#0A0A0A' },
        light: { type: String, default: '#FFFFFF' }
    },
    fonts: {
        heading: { type: String, default: 'Outfit' },
        body: { type: String, default: 'Inter' }
    },
    lastUpdatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, { timestamps: true });

module.exports = mongoose.model('SiteConfig', siteConfigSchema);
