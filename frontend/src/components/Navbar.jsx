import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, Heart, LogOut, LayoutDashboard, Settings, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useCartStore from '../store/useCartStore';
import useAuthStore from '../store/useAuthStore';
import { ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import API from '../api';
import { getImageUrl } from '../utils/imageUrl';

import AuthModal from './AuthModal';

const Navbar = () => {
    const navigate = useNavigate();
    const searchInputRef = useRef(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const { cartItems, totalItems, removeFromCart } = useCartStore();
    const { user, logout, setAuthModal } = useAuthStore();
    const location = useLocation();

    // Close dropdowns on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isDropdownOpen && !event.target.closest('.account-dropdown')) {
                setIsDropdownOpen(false);
            }
            if (isCartOpen && !event.target.closest('.cart-dropdown')) {
                setIsCartOpen(false);
            }
            if (showSearchResults && !event.target.closest('.search-container')) {
                setShowSearchResults(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isDropdownOpen, isCartOpen, showSearchResults]);

    // Debounced search
    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (searchQuery.trim().length > 1) {
                try {
                    const { data } = await API.get(`/products?keyword=${searchQuery}`);
                    setSearchResults(data.products.slice(0, 5));
                    setShowSearchResults(true);
                } catch (err) {
                    console.error(err);
                }
            } else {
                setSearchResults([]);
                setShowSearchResults(false);
            }
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery]);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = () => {
        if (searchQuery.trim()) {
            navigate(`/products?keyword=${searchQuery}`);
            setSearchQuery('');
            setSearchResults([]);
            setShowSearchResults(false);
        }
    };

    const navLinks = [
        { name: 'Shop', path: '/products' },
        { name: 'Our Story', path: '/about' },
        { name: 'Contact Us', path: '/contact' },
    ];

    const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 print:hidden ${isScrolled ? 'shadow-lg' : ''}`}>
            {/* Main Navbar - Two Row Layout */}
            <div className={`bg-white/95 backdrop-blur-xl border-b border-gray-100 transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'}`}>
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Top Row */}
                    <div className="flex items-center gap-4 lg:gap-8 mb-3">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
                            <div className="w-10 h-10 bg-dark rounded-xl flex items-center justify-center text-white group-hover:bg-primary transition-colors">
                                G
                            </div>
                            <div className="hidden sm:block">
                                <span className="text-xl font-black tracking-tight text-dark">GEOX</span>
                                <span className="text-xl font-black tracking-tight text-primary-light">SHOP</span>
                            </div>
                        </Link>

                        {/* Search Bar - Prominent Central Position */}
                        <div className="flex-1 max-w-4xl mx-auto relative search-container">
                            <div className="relative">
                                <input
                                    ref={searchInputRef}
                                    type="text"
                                    placeholder="Search for products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') handleSearch();
                                    }}
                                    className="w-full h-12 pl-4 pr-24 rounded-xl bg-white border-2 border-gray-200 focus:border-primary focus:ring-2 ring-primary/20 transition-all outline-none text-sm font-medium placeholder:text-gray-400"
                                />
                                <button
                                    onClick={handleSearch}
                                    className="absolute right-1 top-1/2 -translate-y-1/2 h-10 px-6 bg-primary hover:bg-primary-dark text-white rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
                                >
                                    <Search className="w-4 h-4" />
                                    <span className="hidden sm:inline">Search</span>
                                </button>
                            </div>

                            {/* Search Autocomplete Dropdown */}
                            <AnimatePresence>
                                {showSearchResults && searchResults.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
                                    >
                                        <div className="p-3 border-b border-gray-50">
                                            <p className="text-xs font-bold text-primary uppercase">Products</p>
                                        </div>
                                        <div className="max-h-96 overflow-y-auto">
                                            {searchResults.map((product) => (
                                                <Link
                                                    key={product._id}
                                                    to={`/product/${product._id}`}
                                                    onClick={() => {
                                                        setSearchQuery('');
                                                        setSearchResults([]);
                                                        setShowSearchResults(false);
                                                    }}
                                                    className="flex gap-3 p-3 hover:bg-gray-50 transition-colors"
                                                >
                                                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                                                        <img src={getImageUrl(product.images[0])} alt={product.name} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="font-bold text-sm text-dark line-clamp-1">{product.name}</h4>
                                                        <p className="text-xs text-gray-500">{product.category?.name}</p>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <p className="text-sm font-black text-primary">{product.discountPrice || product.price} TND</p>
                                                            {product.discountPrice > 0 && (
                                                                <p className="text-xs text-gray-400 line-through">{product.price} TND</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                        {searchQuery && (
                                            <div className="p-3 border-t border-gray-50 bg-gray-50/50">
                                                <button
                                                    onClick={handleSearch}
                                                    className="w-full py-2.5 bg-primary text-white font-bold rounded-lg text-sm hover:bg-primary-dark transition-all flex items-center justify-center gap-2"
                                                >
                                                    View all results for "{searchQuery}"
                                                    <ArrowRight className="w-4 h-4" />
                                                </button>
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Right Actions */}
                        <div className="flex items-center gap-4">
                            {/* Account Section */}
                            <div className="hidden md:block relative account-dropdown">
                                {user ? (
                                    <button
                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                                    >
                                        <div className="text-left">
                                            <p className="text-xs text-gray-500">Hello,</p>
                                            <p className="text-sm font-bold text-dark flex items-center gap-1">
                                                {user.name}
                                                <ChevronDown className="w-4 h-4" />
                                            </p>
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <User className="w-4 h-4" />
                                        </div>
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setAuthModal(true, 'login')}
                                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                                    >
                                        <div className="text-left">
                                            <p className="text-xs text-gray-500">Hello, Sign in</p>
                                            <p className="text-sm font-bold text-dark flex items-center gap-1">
                                                Account
                                                <ChevronDown className="w-4 h-4" />
                                            </p>
                                        </div>
                                    </button>
                                )}

                                {/* Account Dropdown */}
                                <AnimatePresence>
                                    {isDropdownOpen && user && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 z-50"
                                        >
                                            <div className="p-3 border-b border-gray-50">
                                                <p className="text-xs font-bold text-gray-500">Logged in as</p>
                                                <p className="font-bold text-dark truncate">{user.name}</p>
                                                <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                            </div>

                                            <div className="py-2 space-y-1">
                                                <Link
                                                    to={user.role === 'admin' ? "/admin/settings" : "/profile"}
                                                    onClick={() => setIsDropdownOpen(false)}
                                                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                                                >
                                                    <User className="w-4 h-4 text-gray-400" />
                                                    <span className="text-sm font-medium text-dark">{user.role === 'admin' ? "Settings" : "My Profile"}</span>
                                                </Link>

                                                {user.role === 'admin' ? (
                                                    <Link
                                                        to="/admin"
                                                        onClick={() => setIsDropdownOpen(false)}
                                                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                                                    >
                                                        <LayoutDashboard className="w-4 h-4 text-gray-400" />
                                                        <span className="text-sm font-medium text-dark">Admin Dashboard</span>
                                                    </Link>
                                                ) : (
                                                    <>
                                                        <Link
                                                            to="/profile/orders"
                                                            onClick={() => setIsDropdownOpen(false)}
                                                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                                                        >
                                                            <ShoppingBag className="w-4 h-4 text-gray-400" />
                                                            <span className="text-sm font-medium text-dark">My Orders</span>
                                                        </Link>
                                                        <Link
                                                            to="/profile/wishlist"
                                                            onClick={() => setIsDropdownOpen(false)}
                                                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                                                        >
                                                            <Heart className="w-4 h-4 text-gray-400" />
                                                            <span className="text-sm font-medium text-dark">Wishlist</span>
                                                        </Link>
                                                    </>
                                                )}
                                            </div>

                                            <div className="pt-2 border-t border-gray-50">
                                                <button
                                                    onClick={() => { logout(); setIsDropdownOpen(false); }}
                                                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                                                >
                                                    <LogOut className="w-4 h-4" />
                                                    <span className="text-sm font-bold">Sign Out</span>
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Cart */}
                            <div className="relative cart-dropdown">
                                <button
                                    onClick={() => setIsCartOpen(!isCartOpen)}
                                    className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors"
                                >
                                    <div className="flex flex-col items-center">
                                        <div className="relative">
                                            <ShoppingCart className="w-6 h-6 text-dark" />
                                            {totalItems > 0 && (
                                                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                                    {totalItems}
                                                </span>
                                            )}
                                        </div>
                                        <span className="hidden sm:block text-xs font-bold text-dark mt-1">
                                            {totalPrice.toFixed(2)} TND
                                        </span>
                                    </div>
                                </button>

                                {/* Cart Dropdown */}
                                <AnimatePresence>
                                    {isCartOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
                                        >
                                            <div className="p-4 border-b border-gray-50 flex justify-between items-center">
                                                <h3 className="font-black text-lg text-dark">Shopping Cart</h3>
                                                <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-600">{totalItems} Items</span>
                                            </div>

                                            <div className="max-h-96 overflow-y-auto p-4 space-y-3">
                                                {cartItems.length === 0 ? (
                                                    <div className="py-12 text-center">
                                                        <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                                        <p className="text-gray-500 font-medium">Your cart is empty</p>
                                                    </div>
                                                ) : (
                                                    cartItems.map((item) => (
                                                        <div key={item._id} className="flex gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group relative">
                                                            <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                                                                <img src={getImageUrl(item.images[0])} alt={item.name} className="w-full h-full object-cover" />
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <h4 className="font-bold text-sm text-dark line-clamp-1 pr-6">{item.name}</h4>
                                                                <p className="text-xs text-gray-500">{item.category?.name}</p>
                                                                <div className="flex justify-between items-center mt-1">
                                                                    <p className="text-xs text-gray-600">{item.quantity} x {item.price} TND</p>
                                                                    <p className="text-sm font-black text-primary">{item.price * item.quantity} TND</p>
                                                                </div>
                                                            </div>
                                                            <button
                                                                onClick={(e) => { e.stopPropagation(); removeFromCart(item._id); }}
                                                                className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-50 text-red-400 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                                                            >
                                                                <Trash2 className="w-3.5 h-3.5" />
                                                            </button>
                                                        </div>
                                                    ))
                                                )}
                                            </div>

                                            {cartItems.length > 0 && (
                                                <div className="p-4 bg-gray-50 border-t border-gray-100 space-y-3">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-sm font-bold text-gray-600">Subtotal</span>
                                                        <span className="text-xl font-black text-dark">{totalPrice.toFixed(2)} TND</span>
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <Link
                                                            to="/cart"
                                                            onClick={() => setIsCartOpen(false)}
                                                            className="py-3 rounded-lg border-2 border-gray-200 text-dark font-bold text-sm hover:bg-gray-100 transition-all text-center"
                                                        >
                                                            View Cart
                                                        </Link>
                                                        <Link
                                                            to="/checkout"
                                                            onClick={() => setIsCartOpen(false)}
                                                            className="py-3 rounded-lg bg-primary text-white font-bold text-sm hover:bg-primary-dark transition-all text-center"
                                                        >
                                                            Checkout
                                                        </Link>
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Mobile Menu Toggle */}
                            <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2 text-dark">
                                <Menu className="w-6 h-6" />
                            </button>
                        </div>
                    </div>

                    {/* Bottom Row - Navigation Links */}
                    <div className="hidden lg:flex items-center gap-8 pt-3 border-t border-gray-100">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-bold transition-colors py-2 border-b-2 ${location.pathname === link.path
                                    ? 'text-primary border-primary'
                                    : 'text-gray-600 hover:text-dark border-transparent hover:border-gray-300'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/profile/wishlist"
                            className={`text-sm font-bold transition-colors py-2 border-b-2 flex items-center gap-2 ${location.pathname === '/profile/wishlist'
                                ? 'text-primary border-primary'
                                : 'text-gray-600 hover:text-dark border-transparent hover:border-gray-300'
                                }`}
                        >
                            <Heart className="w-4 h-4" />
                            Wishlist
                        </Link>
                    </div>
                </div>
            </div>

            <AuthModal />

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25 }}
                        className="fixed inset-0 z-[60] bg-white flex flex-col"
                    >
                        <div className="flex justify-between items-center p-6 border-b border-gray-100">
                            <span className="text-2xl font-black tracking-tight">GEOX<span className="text-primary-light">SHOP</span></span>
                            <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-lg hover:bg-gray-100">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {/* Search - Mobile */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleSearch();
                                            setIsMenuOpen(false);
                                        }
                                    }}
                                    className="w-full h-12 pl-4 pr-12 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 ring-primary/20 transition-all outline-none text-sm"
                                />
                                <button
                                    onClick={() => {
                                        handleSearch();
                                        setIsMenuOpen(false);
                                    }}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-lg"
                                >
                                    <Search className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Navigation Links */}
                            <div className="space-y-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={`block p-4 rounded-lg font-bold text-lg ${location.pathname === link.path
                                            ? 'bg-primary text-white'
                                            : 'hover:bg-gray-50 text-dark'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <Link
                                    to="/profile/wishlist"
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`flex items-center gap-3 p-4 rounded-lg font-bold text-lg ${location.pathname === '/profile/wishlist'
                                        ? 'bg-primary text-white'
                                        : 'hover:bg-gray-50 text-dark'
                                        }`}
                                >
                                    <Heart className="w-5 h-5" />
                                    Wishlist
                                </Link>
                            </div>

                            {/* User Section */}
                            {user ? (
                                <div className="space-y-3">
                                    <div className="p-4 bg-gray-50 rounded-lg">
                                        <p className="text-xs font-bold text-gray-500">Logged in as</p>
                                        <p className="font-black text-dark">{user.name}</p>
                                        <p className="text-sm text-gray-600">{user.email}</p>
                                    </div>
                                    <Link
                                        to={user.role === 'admin' ? "/admin" : "/profile"}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block p-4 rounded-lg bg-gray-50 font-bold text-dark hover:bg-gray-100"
                                    >
                                        {user.role === 'admin' ? "Admin Dashboard" : "My Profile"}
                                    </Link>
                                    <Link
                                        to="/profile/orders"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block p-4 rounded-lg bg-gray-50 font-bold text-dark hover:bg-gray-100"
                                    >
                                        My Orders
                                    </Link>
                                    <button
                                        onClick={() => { logout(); setIsMenuOpen(false); }}
                                        className="w-full p-4 rounded-lg bg-red-50 text-red-500 font-bold hover:bg-red-100"
                                    >
                                        Sign Out
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => { setAuthModal(true, 'register'); setIsMenuOpen(false); }}
                                    className="w-full p-4 rounded-lg bg-primary text-white font-bold text-lg hover:bg-primary-dark"
                                >
                                    Sign In / Join Us
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
