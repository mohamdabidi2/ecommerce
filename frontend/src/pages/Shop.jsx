import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, X, ChevronDown, ChevronRight, Package, Heart, Star, ShoppingCart, Tag } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import API from '../api';
import useAuthStore from '../store/useAuthStore';
import useCartStore from '../store/useCartStore';
import { showSuccess, showError } from '../utils/toast';
import { getImageUrl } from '../utils/imageUrl';

const Shop = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const { user, setAuthModal } = useAuthStore();
    const { addToCart } = useCartStore();
    const [wishlist, setWishlist] = useState([]);

    // Advanced filter states
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const [selectedRating, setSelectedRating] = useState(0);
    const [showOnSale, setShowOnSale] = useState(false);
    const [showInStock, setShowInStock] = useState(false);
    const [activeFilters, setActiveFilters] = useState([]);

    // Read search query from URL if coming from navbar search
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const query = params.get('q');
        if (query) {
            setSearchTerm(query);
        }
    }, [location.search]);

    useEffect(() => {
        if (user) {
            fetchWishlist();
        }
    }, [user]);

    const fetchWishlist = async () => {
        try {
            const { data } = await API.get('/users/wishlist');
            setWishlist(data.map(item => item._id));
        } catch (err) {
            console.error(err);
        }
    };

    const toggleWishlist = async (productId, e) => {
        e.stopPropagation();
        if (!user) {
            setAuthModal(true, 'login');
            return;
        }

        try {
            if (wishlist.includes(productId)) {
                await API.delete(`/users/wishlist/${productId}`);
                setWishlist(prev => prev.filter(id => id !== productId));
                showSuccess('Removed from wishlist');
            } else {
                await API.post(`/users/wishlist/${productId}`);
                setWishlist(prev => [...prev, productId]);
                showSuccess('Added to wishlist');
            }
        } catch (err) {
            showError('Failed to update wishlist');
        }
    };

    const handleAddToCart = async (product, e) => {
        e.stopPropagation();
        if (product.stock === 0) {
            showError('Product is out of stock');
            return;
        }
        addToCart(product, 1);
        showSuccess('Added to cart');
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [searchTerm, selectedCategory, sortBy]);

    const fetchCategories = async () => {
        try {
            const { data } = await API.get('/categories');
            setCategories(data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const { data } = await API.get(`/products?keyword=${searchTerm}&category=${selectedCategory}&sort=${sortBy}`);
            setProducts(data.products);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Client-side filtering for advanced filters
    const filteredProducts = products.filter(product => {
        const price = product.discountPrice || product.price;
        if (price < priceRange[0] || price > priceRange[1]) return false;
        if (selectedRating > 0 && (product.rating || 0) < selectedRating) return false;
        if (showOnSale && !product.discountPrice) return false;
        if (showInStock && product.stock === 0) return false;
        return true;
    });

    const clearAllFilters = () => {
        setSearchTerm('');
        setSelectedCategory('');
        setPriceRange([0, 1000]);
        setSelectedRating(0);
        setShowOnSale(false);
        setShowInStock(false);
        setActiveFilters([]);
    };

    const removeFilter = (filterType) => {
        if (filterType === 'category') setSelectedCategory('');
        if (filterType === 'price') setPriceRange([0, 1000]);
        if (filterType === 'rating') setSelectedRating(0);
        if (filterType === 'sale') setShowOnSale(false);
        if (filterType === 'stock') setShowInStock(false);
        if (filterType === 'search') setSearchTerm('');
    };

    const renderStars = (rating) => {
        return Array(5).fill(null).map((_, i) => (
            <Star
                key={i}
                className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
            />
        ));
    };

    return (
        <div className="min-h-screen pb-20">
            {/* Breadcrumb */}
            <div className="mb-6 flex items-center gap-2 text-sm">
                <button onClick={() => navigate('/')} className="text-primary hover:underline font-medium">Home</button>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600 font-medium">Shop</span>
                {selectedCategory && (
                    <>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600 font-medium">
                            {categories.find(c => c._id === selectedCategory)?.name}
                        </span>
                    </>
                )}
            </div>

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-4xl lg:text-5xl font-black tracking-tight mb-2">
                    Discover <span className="text-luxury-gold">Products</span>
                </h1>
                <p className="text-gray-500 text-lg">
                    {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'}
                    {searchTerm && ` for "${searchTerm}"`}
                </p>
            </div>

            {/* Active Filters */}
            {(searchTerm || selectedCategory || selectedRating > 0 || showOnSale || showInStock || priceRange[0] > 0 || priceRange[1] < 1000) && (
                <div className="mb-6 flex flex-wrap items-center gap-3">
                    <span className="text-sm font-semibold text-gray-700">Active Filters:</span>
                    {searchTerm && (
                        <motion.button
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            onClick={() => removeFilter('search')}
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                        >
                            Search: {searchTerm}
                            <X className="w-3.5 h-3.5" />
                        </motion.button>
                    )}
                    {selectedCategory && (
                        <motion.button
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            onClick={() => removeFilter('category')}
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                        >
                            {categories.find(c => c._id === selectedCategory)?.name}
                            <X className="w-3.5 h-3.5" />
                        </motion.button>
                    )}
                    {selectedRating > 0 && (
                        <motion.button
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            onClick={() => removeFilter('rating')}
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                        >
                            {selectedRating}+ Stars
                            <X className="w-3.5 h-3.5" />
                        </motion.button>
                    )}
                    {showOnSale && (
                        <motion.button
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            onClick={() => removeFilter('sale')}
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                        >
                            On Sale
                            <X className="w-3.5 h-3.5" />
                        </motion.button>
                    )}
                    {showInStock && (
                        <motion.button
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            onClick={() => removeFilter('stock')}
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                        >
                            In Stock
                            <X className="w-3.5 h-3.5" />
                        </motion.button>
                    )}
                    {(priceRange[0] > 0 || priceRange[1] < 1000) && (
                        <motion.button
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            onClick={() => removeFilter('price')}
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                        >
                            {priceRange[0]} - {priceRange[1]} TND
                            <X className="w-3.5 h-3.5" />
                        </motion.button>
                    )}
                    <button
                        onClick={clearAllFilters}
                        className="text-sm font-semibold text-red-500 hover:text-red-600 underline"
                    >
                        Clear All
                    </button>
                </div>
            )}

            <div className="flex gap-8">
                {/* Filters Sidebar - Desktop */}
                <div className="hidden lg:block w-72 flex-shrink-0">
                    <div className="sticky top-24 space-y-6">
                        {/* Search */}
                        <div className="glass rounded-2xl p-6">
                            <h3 className="font-black text-lg mb-4 flex items-center gap-2">
                                <Search className="w-5 h-5 text-primary" />
                                Search
                            </h3>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 ring-primary/20 outline-none"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Categories */}
                        <div className="glass rounded-2xl p-6">
                            <h3 className="font-black text-lg mb-4 flex items-center gap-2">
                                <Filter className="w-5 h-5 text-primary" />
                                Categories
                            </h3>
                            <div className="space-y-2">
                                <button
                                    onClick={() => setSelectedCategory('')}
                                    className={`w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${selectedCategory === ''
                                        ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                        : 'hover:bg-gray-50 text-gray-700'
                                        }`}
                                >
                                    All Categories
                                </button>
                                {categories.map(cat => (
                                    <button
                                        key={cat._id}
                                        onClick={() => setSelectedCategory(cat._id)}
                                        className={`w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${selectedCategory === cat._id
                                            ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                            : 'hover:bg-gray-50 text-gray-700'
                                            }`}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="glass rounded-2xl p-6">
                            <h3 className="font-black text-lg mb-4">Price Range</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-sm font-semibold text-gray-700">
                                    <span>{priceRange[0]} TND</span>
                                    <span>-</span>
                                    <span>{priceRange[1]} TND</span>
                                </div>
                                <div className="space-y-2">
                                    <input
                                        type="range"
                                        min="0"
                                        max="1000"
                                        value={priceRange[0]}
                                        onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                                        className="w-full accent-primary"
                                    />
                                    <input
                                        type="range"
                                        min="0"
                                        max="1000"
                                        value={priceRange[1]}
                                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                        className="w-full accent-primary"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Rating Filter */}
                        <div className="glass rounded-2xl p-6">
                            <h3 className="font-black text-lg mb-4">Customer Rating</h3>
                            <div className="space-y-2">
                                {[4, 3, 2, 1].map(rating => (
                                    <button
                                        key={rating}
                                        onClick={() => setSelectedRating(rating)}
                                        className={`w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center gap-2 ${selectedRating === rating
                                            ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                            : 'hover:bg-gray-50 text-gray-700'
                                            }`}
                                    >
                                        <div className="flex items-center gap-1">
                                            {renderStars(rating)}
                                        </div>
                                        <span>& Up</span>
                                    </button>
                                ))}
                                {selectedRating > 0 && (
                                    <button
                                        onClick={() => setSelectedRating(0)}
                                        className="w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm hover:bg-gray-50 text-gray-700"
                                    >
                                        All Ratings
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Availability */}
                        <div className="glass rounded-2xl p-6">
                            <h3 className="font-black text-lg mb-4">Availability</h3>
                            <div className="space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={showInStock}
                                        onChange={(e) => setShowInStock(e.target.checked)}
                                        className="w-5 h-5 rounded accent-primary cursor-pointer"
                                    />
                                    <span className="font-medium text-sm text-gray-700">In Stock Only</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={showOnSale}
                                        onChange={(e) => setShowOnSale(e.target.checked)}
                                        className="w-5 h-5 rounded accent-primary cursor-pointer"
                                    />
                                    <span className="font-medium text-sm text-gray-700">On Sale</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Filter Button */}
                <button
                    onClick={() => setShowMobileFilters(true)}
                    className="lg:hidden fixed bottom-6 right-6 z-40 bg-primary text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold"
                >
                    <Filter className="w-5 h-5" />
                    Filters
                </button>

                {/* Mobile Filters Modal */}
                <AnimatePresence>
                    {showMobileFilters && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                            onClick={() => setShowMobileFilters(false)}
                        >
                            <motion.div
                                initial={{ x: '100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '100%' }}
                                transition={{ type: 'spring', damping: 25 }}
                                className="absolute right-0 top-0 bottom-0 w-80 bg-white overflow-y-auto p-6 space-y-6"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-2xl font-black">Filters</h2>
                                    <button
                                        onClick={() => setShowMobileFilters(false)}
                                        className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Mobile filter content - same as desktop but without glass effect */}
                                <div className="space-y-6">
                                    {/* Search */}
                                    <div>
                                        <h3 className="font-black text-lg mb-3">Search</h3>
                                        <input
                                            type="text"
                                            placeholder="Search products..."
                                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 ring-primary/20 outline-none"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>

                                    {/* Categories */}
                                    <div>
                                        <h3 className="font-black text-lg mb-3">Categories</h3>
                                        <div className="space-y-2">
                                            <button
                                                onClick={() => setSelectedCategory('')}
                                                className={`w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm ${selectedCategory === '' ? 'bg-primary text-white' : 'bg-gray-50'
                                                    }`}
                                            >
                                                All Categories
                                            </button>
                                            {categories.map(cat => (
                                                <button
                                                    key={cat._id}
                                                    onClick={() => setSelectedCategory(cat._id)}
                                                    className={`w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm ${selectedCategory === cat._id ? 'bg-primary text-white' : 'bg-gray-50'
                                                        }`}
                                                >
                                                    {cat.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Price Range */}
                                    <div>
                                        <h3 className="font-black text-lg mb-3">Price Range</h3>
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3 text-sm font-semibold">
                                                <span>{priceRange[0]} TND</span>
                                                <span>-</span>
                                                <span>{priceRange[1]} TND</span>
                                            </div>
                                            <div className="space-y-2">
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="1000"
                                                    value={priceRange[0]}
                                                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                                                    className="w-full accent-primary"
                                                />
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="1000"
                                                    value={priceRange[1]}
                                                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                                    className="w-full accent-primary"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Rating */}
                                    <div>
                                        <h3 className="font-black text-lg mb-3">Customer Rating</h3>
                                        <div className="space-y-2">
                                            {[4, 3, 2, 1].map(rating => (
                                                <button
                                                    key={rating}
                                                    onClick={() => setSelectedRating(rating)}
                                                    className={`w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 ${selectedRating === rating ? 'bg-primary text-white' : 'bg-gray-50'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-1">
                                                        {renderStars(rating)}
                                                    </div>
                                                    <span>& Up</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Availability */}
                                    <div>
                                        <h3 className="font-black text-lg mb-3">Availability</h3>
                                        <div className="space-y-3">
                                            <label className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    checked={showInStock}
                                                    onChange={(e) => setShowInStock(e.target.checked)}
                                                    className="w-5 h-5 rounded accent-primary"
                                                />
                                                <span className="font-medium text-sm">In Stock Only</span>
                                            </label>
                                            <label className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    checked={showOnSale}
                                                    onChange={(e) => setShowOnSale(e.target.checked)}
                                                    className="w-5 h-5 rounded accent-primary"
                                                />
                                                <span className="font-medium text-sm">On Sale</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                {/* Apply Filters Button */}
                                <button
                                    onClick={() => setShowMobileFilters(false)}
                                    className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors"
                                >
                                    Apply Filters
                                </button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Main Content */}
                <div className="flex-1 min-w-0">
                    {/* Sort Bar */}
                    <div className="flex items-center justify-between mb-6 glass rounded-2xl p-4">
                        <p className="text-sm font-semibold text-gray-600">
                            Showing {filteredProducts.length} of {products.length} products
                        </p>
                        <div className="flex items-center gap-3">
                            <label className="text-sm font-semibold text-gray-600">Sort by:</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:ring-2 ring-primary/20 outline-none cursor-pointer"
                            >
                                <option value="newest">Newest Arrivals</option>
                                <option value="priceLow">Price: Low to High</option>
                                <option value="priceHigh">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                        {loading ? (
                            Array(8).fill(null).map((_, i) => (
                                <div key={i} className="glass rounded-2xl aspect-[3/4] animate-pulse"></div>
                            ))
                        ) : (
                            filteredProducts.map((product) => (
                                <motion.div
                                    key={product._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="group cursor-pointer"
                                    onClick={() => navigate(`/product/${product._id}`)}
                                >
                                    <div className="glass rounded-2xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-primary/10">
                                        {/* Image Container */}
                                        <div className="relative aspect-square bg-white p-6">
                                            <img
                                                src={getImageUrl(product.images[0])}
                                                alt={product.name}
                                                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                                            />

                                            {/* Badges */}
                                            <div className="absolute top-3 left-3 flex flex-col gap-2">
                                                {product.discountPrice > 0 && (
                                                    <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                                                        -{Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
                                                    </div>
                                                )}
                                                {product.stock === 0 && (
                                                    <div className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                                                        Out of Stock
                                                    </div>
                                                )}
                                            </div>

                                            {/* Wishlist Button */}
                                            <button
                                                onClick={(e) => toggleWishlist(product._id, e)}
                                                className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 ${wishlist.includes(product._id)
                                                    ? 'bg-red-500 text-white'
                                                    : 'bg-white/90 backdrop-blur-sm text-gray-600 hover:text-red-500'
                                                    }`}
                                            >
                                                <Heart className={`w-4 h-4 ${wishlist.includes(product._id) ? 'fill-current' : ''}`} />
                                            </button>

                                            {/* Quick Add to Cart */}
                                            <motion.button
                                                initial={{ opacity: 0, y: 10 }}
                                                whileHover={{ opacity: 1, y: 0 }}
                                                onClick={(e) => handleAddToCart(product, e)}
                                                disabled={product.stock === 0}
                                                className={`absolute bottom-3 left-3 right-3 bg-primary text-white py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all shadow-lg ${product.stock === 0 ? 'bg-gray-400 cursor-not-allowed' : 'hover:bg-primary/90'
                                                    }`}
                                            >
                                                <ShoppingCart className="w-4 h-4" />
                                                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                                            </motion.button>
                                        </div>

                                        {/* Product Info */}
                                        <div className="p-4 space-y-2">
                                            <p className="text-xs font-bold text-primary/60 uppercase tracking-wider">
                                                {product.category?.name}
                                            </p>
                                            <h3 className="font-bold text-gray-900 line-clamp-2 min-h-[3rem]">
                                                {product.name}
                                            </h3>

                                            {/* Rating */}
                                            <div className="flex items-center gap-2">
                                                <div className="flex items-center gap-0.5">
                                                    {renderStars(product.rating || 0)}
                                                </div>
                                                <span className="text-xs text-gray-500">
                                                    ({product.numReviews || 0})
                                                </span>
                                            </div>

                                            {/* Price */}
                                            <div className="flex items-center gap-2 pt-1">
                                                <p className="text-xl font-black text-primary">
                                                    {product.discountPrice || product.price} TND
                                                </p>
                                                {product.discountPrice > 0 && (
                                                    <p className="text-sm font-semibold text-gray-400 line-through">
                                                        {product.price} TND
                                                    </p>
                                                )}
                                            </div>

                                            {/* Stock Status */}
                                            {product.stock > 0 && product.stock < 10 && (
                                                <p className="text-xs text-orange-500 font-semibold">
                                                    Only {product.stock} left in stock
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>

                    {/* No Results */}
                    {!loading && filteredProducts.length === 0 && (
                        <div className="text-center py-20 glass rounded-3xl">
                            <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                            <h3 className="text-2xl font-black text-gray-400 mb-2">No products found</h3>
                            <p className="text-gray-500 mb-6">Try adjusting your filters or search terms</p>
                            <button onClick={clearAllFilters} className="btn-primary">
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;
