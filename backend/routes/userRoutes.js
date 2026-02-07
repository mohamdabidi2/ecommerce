const express = require('express');
const router = express.Router();
const {
    registerUser,
    authUser,
    getUserProfile,
    getUsers,
    deleteUser,
    updateUserProfile,
    updateUser,
    getWishlist,
    addToWishlist,
    removeFromWishlist,
    getNotifications,
    markNotificationAsRead,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    getAddresses
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/', registerUser);
router.post('/login', authUser);
router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);
router.post('/profile/upload', protect, upload.single('avatar'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
    }
    const filePath = `/${req.file.path.replace(/\\/g, '/')}`;
    res.send(filePath);
});

// Wishlist routes
router.route('/wishlist').get(protect, getWishlist);
router.route('/wishlist/:id')
    .post(protect, addToWishlist)
    .delete(protect, removeFromWishlist);

// Notification routes
router.route('/notifications').get(protect, getNotifications);
router.route('/notifications/:id/read').put(protect, markNotificationAsRead);

// Address routes
router.route('/addresses')
    .get(protect, getAddresses)
    .post(protect, addAddress);
router.route('/addresses/:id')
    .delete(protect, deleteAddress);
router.route('/addresses/:id/default').put(protect, setDefaultAddress);

// Admin routes
router.route('/').get(protect, admin, getUsers);
router.route('/:id')
    .delete(protect, admin, deleteUser)
    .put(protect, admin, updateUser);

module.exports = router;
