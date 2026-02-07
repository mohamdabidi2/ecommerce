import React, { useEffect, useState } from 'react';
import {
    Heart, Sparkles, ShoppingBag, Trash2,
    ArrowRight, ShoppingCart, CheckCircle2, X,
    LayoutGrid, List, Zap, Star
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../api';
import useCartStore from '../store/useCartStore';
import { getImageUrl } from '../utils/imageUrl';

const UserWishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [moveModal, setMoveModal] = useState({ open: false, product: null, status: 'confirm' });
    const { addToCart } = useCartStore();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchWishlist = async () => {
            try {
                const { data } = await API.get('/users/wishlist');
                setWishlist(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchWishlist();
    }, []);

    const handleRemove = async (id) => {
        try {
            await API.delete(`/users/wishlist/${id}`);
            setWishlist(prev => prev.filter(item => item._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const onMoveToCart = (product) => {
        setMoveModal({ open: true, product, status: 'confirm' });
    };

    const confirmMoveToCart = async () => {
        const { product } = moveModal;
        if (!product) return;
        try {
            addToCart(product);
            await handleRemove(product._id);
            setMoveModal(prev => ({ ...prev, status: 'success' }));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 bg-dark px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-white">
                        <Star className="w-3 h-3 text-primary fill-primary" /> Curated Selections
                    </div>
                    <h1 className="text-6xl font-black tracking-tighter uppercase leading-none">
                        YOUR <span className="text-primary border-b-8 border-primary/20 pb-2">WISHLIST.</span>
                    </h1>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Save the extraordinary for later.</p>
                </div>

                <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border border-gray-100">
                    <p className="px-4 text-[10px] font-black text-dark uppercase tracking-widest border-r border-gray-200">
                        {wishlist.length} Items
                    </p>
                    <div className="flex items-center px-2">
                        <button className="p-2 text-primary opacity-50"><LayoutGrid className="w-4 h-4" /></button>
                        <button className="p-2 text-gray-400 hover:text-dark transition-colors"><List className="w-4 h-4" /></button>
                    </div>
                </div>
            </div>

            {/* Wishlist Grid */}
            {loading ? (
                <div className="py-32 flex flex-col items-center justify-center space-y-4 glass rounded-[4rem]">
                    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-400 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Scanning Archive...</p>
                </div>
            ) : wishlist.length === 0 ? (
                <div className="py-32 glass rounded-[4rem] text-center space-y-8 bg-slate-50/50 border-dashed border-gray-200">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto shadow-xl">
                        <Heart className="w-10 h-10 text-gray-100" />
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-4xl font-black italic tracking-tighter uppercase text-gray-300 leading-none">NOTHING SAVED.</h3>
                        <p className="text-gray-400 font-medium max-w-xs mx-auto text-sm">
                            Your collection is currently empty. Explore the catalog to find your next statement piece.
                        </p>
                    </div>
                    <Link to="/products" className="inline-flex h-16 px-12 bg-dark text-white rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-all shadow-2xl shadow-dark/10 items-center gap-3 group">
                        Enter Collections <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                    {wishlist.map((product, i) => (
                        <motion.div
                            key={product._id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="group relative"
                        >
                            <div className="glass p-6 rounded-[3rem] bg-white border border-gray-100 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 group-hover:border-primary/20">
                                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-slate-50 mb-8 select-none">
                                    <img
                                        src={getImageUrl(product.images[0])}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                                    />
                                    {/* Quick Actions Overlay */}
                                    <div className="absolute inset-0 bg-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="absolute top-6 right-6 flex flex-col gap-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                                        <button
                                            onClick={() => handleRemove(product._id)}
                                            className="w-12 h-12 rounded-2xl bg-white text-dark hover:bg-red-500 hover:text-white transition-all shadow-xl flex items-center justify-center group/btn"
                                            title="Remove from wishlist"
                                        >
                                            <Trash2 className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                                        </button>
                                    </div>

                                    {/* Brand Badge */}
                                    <div className="absolute bottom-6 left-6">
                                        <div className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50">
                                            <p className="text-[9px] font-black text-dark uppercase tracking-widest leading-none">Atelier Series</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6 px-2">
                                    <div className="flex justify-between items-start gap-4">
                                        <div className="space-y-1">
                                            <h4 className="font-black text-dark uppercase tracking-tighter text-xl leading-none group-hover:text-primary transition-colors">{product.name}</h4>
                                            <div className="flex items-center gap-2">
                                                <Zap className="w-3 h-3 text-primary" />
                                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{product.category?.name || 'Limited Edition'}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-black text-dark italic tracking-tighter leading-none">{product.price}</p>
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">TND</p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => onMoveToCart(product)}
                                        className="w-full h-16 rounded-[1.8rem] bg-dark text-white font-black text-[11px] uppercase tracking-[0.2em] hover:bg-primary transition-all flex items-center justify-center gap-3 shadow-2xl shadow-dark/10 relative overflow-hidden group/moving"
                                    >
                                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/moving:translate-y-0 transition-transform duration-500"></div>
                                        <ShoppingBag className="w-4 h-4 relative z-10" />
                                        <span className="relative z-10">Add to Bag</span>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Premium Confirm Modal */}
            <AnimatePresence>
                {moveModal.open && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMoveModal({ open: false, product: null, status: 'confirm' })}
                            className="absolute inset-0 bg-dark/60 backdrop-blur-xl"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 40 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 40 }}
                            className="relative bg-white rounded-[4rem] p-12 max-w-lg w-full shadow-2xl overflow-hidden border border-gray-100"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px]"></div>

                            {moveModal.status === 'confirm' ? (
                                <div className="space-y-10 text-center relative z-10">
                                    <div className="w-24 h-24 bg-dark rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl rotate-3">
                                        <ShoppingCart className="w-10 h-10 text-primary" />
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="text-4xl font-black italic tracking-tighter uppercase text-dark">Bag Update?</h3>
                                        <p className="text-gray-400 font-medium leading-relaxed">
                                            Move <span className="text-dark font-black italic underline decoration-primary decoration-4 underline-offset-4">"{moveModal.product?.name}"</span> to your active shopping bag?
                                        </p>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <button
                                            onClick={confirmMoveToCart}
                                            className="h-16 rounded-3xl bg-primary text-white font-black uppercase tracking-[0.2em] text-[11px] hover:bg-dark transition-all shadow-2xl shadow-primary/20"
                                        >
                                            Confirm Transfer
                                        </button>
                                        <button
                                            onClick={() => setMoveModal({ open: false, product: null, status: 'confirm' })}
                                            className="h-16 rounded-3xl bg-slate-50 text-gray-400 font-black uppercase tracking-[0.2em] text-[11px] hover:text-dark transition-all"
                                        >
                                            Keep Saved
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-10 text-center relative z-10">
                                    <div className="w-24 h-24 bg-dark rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl text-primary -rotate-3">
                                        <CheckCircle2 className="w-12 h-12" />
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="text-4xl font-black italic tracking-tighter uppercase text-dark leading-none">SECURED IN BAG.</h3>
                                        <p className="text-gray-400 font-medium leading-relaxed">
                                            The item has been successfully transferred to your session bag.
                                        </p>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <button
                                            onClick={() => navigate('/cart')}
                                            className="h-16 rounded-3xl bg-dark text-white font-black uppercase tracking-[0.2em] text-[11px] hover:bg-primary transition-all shadow-2xl shadow-dark/10 flex items-center justify-center gap-3"
                                        >
                                            View Shopping Bag
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => setMoveModal({ open: false, product: null, status: 'confirm' })}
                                            className="h-16 rounded-3xl bg-slate-50 text-dark font-black uppercase tracking-[0.2em] text-[11px] hover:bg-gray-100 transition-all"
                                        >
                                            Return to Wishlist
                                        </button>
                                    </div>
                                </div>
                            )}

                            <button
                                onClick={() => setMoveModal({ open: false, product: null, status: 'confirm' })}
                                className="absolute top-8 right-8 p-3 rounded-2xl bg-slate-50 text-gray-400 hover:text-dark transition-all"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UserWishlist;
