import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, ShoppingCart } from 'lucide-react';
import useCartStore from '../store/useCartStore';
import { getImageUrl } from '../utils/imageUrl';

const Cart = () => {
    const navigate = useNavigate();
    const { cartItems, removeFromCart, updateQuantity } = useCartStore();

    const totalItems = cartItems.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);
    const totalPrice = cartItems.reduce((acc, item) => acc + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0);

    if (cartItems.length === 0) return (
        <div className="min-h-[600px] flex flex-col items-center justify-center space-y-8 glass rounded-[4rem] mx-4 animate-fade-in">
            <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center text-gray-300">
                <ShoppingCart className="w-16 h-16" />
            </div>
            <div className="text-center space-y-2">
                <h2 className="text-4xl font-black tracking-tighter">YOUR CART IS EMPTY.</h2>
                <p className="text-gray-400 text-lg">Start shopping to find your next favorite item.</p>
            </div>
            <Link to="/products" className="btn-primary py-4 px-12 group">
                Browse Products
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto space-y-12 pb-20">
            <h1 className="text-5xl font-black tracking-tighter">SHOPPING BAG <span className="text-primary-light italic">({totalItems})</span></h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-8 space-y-6">
                    <AnimatePresence>
                        {cartItems.map((item) => (
                            <motion.div
                                key={item._id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="glass p-6 rounded-[2.5rem] flex flex-col sm:flex-row items-center gap-8 relative group overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-2 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div className="w-32 h-32 flex-shrink-0 bg-white rounded-2xl p-4 border border-gray-100">
                                    <img src={getImageUrl(item.images[0])} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                                </div>

                                <div className="flex-grow space-y-2">
                                    <h3 className="text-xl font-bold text-dark">{item.name}</h3>
                                    <p className="text-sm font-black text-primary/60 uppercase tracking-widest">{item.category?.name}</p>
                                    <p className="text-2xl font-black">{Number(item.price || 0).toFixed(2)} TND</p>
                                </div>

                                <div className="flex items-center gap-6">
                                    <div className="flex flex-col items-center">
                                        <div className="flex items-center bg-gray-50 rounded-xl px-4 py-2 border">
                                            <button onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))} className="p-1 hover:text-primary"><Minus className="w-4 h-4" /></button>
                                            <span className="w-10 text-center font-bold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                                disabled={item.quantity >= item.stock}
                                                className={`p-1 ${item.quantity >= item.stock ? 'text-gray-300 cursor-not-allowed' : 'hover:text-primary'}`}
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>
                                        {item.quantity >= item.stock && (
                                            <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-tighter">Max Stock reached</p>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Summary */}
                <div className="lg:col-span-4">
                    <div className="glass p-10 rounded-[3rem] sticky top-32 space-y-8 shadow-2xl">
                        <h2 className="text-2xl font-black text-dark">ORDER SUMMARY</h2>

                        <div className="space-y-4 font-bold text-gray-500">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>{totalPrice.toFixed(2)} TND</span>
                            </div>
                            <div className="flex justify-between font-black text-dark">
                                <span>Shipping</span>
                                <span>7.00 TND</span>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-100 flex justify-between items-end">
                            <span className="text-sm font-black text-gray-400 uppercase tracking-widest">Grand Total</span>
                            <span className="text-4xl font-black text-primary">{(totalPrice + 7).toFixed(2)} TND</span>
                        </div>

                        <button
                            onClick={() => navigate('/checkout')}
                            className="w-full btn-primary h-16 rounded-2xl text-lg font-black flex items-center justify-center gap-3 shadow-2xl shadow-primary/40"
                        >
                            Checkout Now
                            <ArrowRight className="w-5 h-5" />
                        </button>

                        <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                            Global Checkout Powered by GeoxSecure
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
