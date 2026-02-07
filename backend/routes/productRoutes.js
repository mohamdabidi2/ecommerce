const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    createProductReview
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
    .get(getProducts)
    .post(protect, admin, createProduct);

router.route('/:id/reviews').post(protect, createProductReview);

router.post('/upload', protect, admin, upload.array('images', 5), (req, res) => {
    const filePaths = req.files.map(file => `/${file.path.replace(/\\/g, '/')}`);
    res.send(filePaths);
});

router.route('/:id')
    .get(getProductById)
    .put(protect, admin, updateProduct)
    .delete(protect, admin, deleteProduct);

module.exports = router;
