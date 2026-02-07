import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Truck, MapPin, Phone, User,
    CheckCircle, Loader, ArrowRight,
    MapPinned, ChevronDown, CheckCircle2,
    Plus, Home as HomeIcon
} from 'lucide-react';
import useCartStore from '../store/useCartStore';
import useAuthStore from '../store/useAuthStore';
import API from '../api';
import toast from 'react-hot-toast';
import { getImageUrl } from '../utils/imageUrl';

const Checkout = () => {
    const navigate = useNavigate();
    const { cartItems, clearCart } = useCartStore();
    const { user } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [showAddressList, setShowAddressList] = useState(false);

    const SHIPPING_FEE = 7.00;
    const itemsTotal = cartItems.reduce((acc, item) => acc + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0);
    const totalPrice = itemsTotal + SHIPPING_FEE;

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        address: '',
        city: ''
    });

    // Initialize with default address if available
    useEffect(() => {
        if (user?.addresses?.length > 0) {
            const defaultAddr = user.addresses.find(a => a.isDefault) || user.addresses[0];
            setFormData({
                fullName: defaultAddr.fullName,
                phone: defaultAddr.phone,
                address: defaultAddr.address,
                city: defaultAddr.city
            });
        }
    }, [user]);

    const selectAddress = (addr) => {
        setFormData({
            fullName: addr.fullName,
            phone: addr.phone,
            address: addr.address,
            city: addr.city
        });
        setShowAddressList(false);
        toast.success('Address selected');
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const orderData = {
                orderItems: cartItems.map(item => ({
                    product: item._id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    image: item.images[0]
                })),
                shippingAddress: formData,
                paymentMethod: 'Cash on Delivery',
                totalPrice: totalPrice,
            };

            const { data } = await API.post('/orders', orderData);
            clearCart();
            navigate(`/order-success/${data._id}`);
        } catch (err) {
            console.error(err);
            toast.error('Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-100 pb-8">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-primary italic border border-primary/20">
                        <Truck className="w-3 h-3" /> Secure Checkout Protocol
                    </div>
                    <h1 className="text-6xl font-black tracking-tighter uppercase leading-none">ORDER <span className="text-dark">FINALIZE.</span></h1>
                    <p className="text-gray-400 font-bold text-xs uppercase tracking-widest leading-relaxed max-w-lg">Complete your purchase using our secure 1-step checkout process.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                <div className="lg:col-span-2 space-y-12">
                    {/* Address Selection Section */}
                    {user?.addresses?.length > 0 && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-black text-dark uppercase tracking-tighter italic flex items-center gap-3">
                                    <MapPinned className="text-primary w-6 h-6" /> Saved addresses
                                </h3>
                                <button
                                    onClick={() => setShowAddressList(!showAddressList)}
                                    className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2"
                                >
                                    Change Address <ChevronDown className={`w-3 h-3 transition-transform ${showAddressList ? 'rotate-180' : ''}`} />
                                </button>
                            </div>

                            <AnimatePresence>
                                {showAddressList && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-4 pb-4"
                                    >
                                        {user.addresses.map((addr) => (
                                            <button
                                                key={addr._id}
                                                onClick={() => selectAddress(addr)}
                                                className="p-6 glass bg-white border border-gray-100 rounded-3xl text-left hover:border-primary/30 hover:shadow-xl transition-all group flex justify-between items-start"
                                            >
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2">
                                                        <HomeIcon className="w-3 h-3 text-primary" />
                                                        <span className="font-black text-[10px] uppercase tracking-widest text-gray-400">{addr.city}</span>
                                                    </div>
                                                    <p className="font-black text-dark uppercase tracking-tight leading-tight">{addr.fullName}</p>
                                                    <p className="text-xs text-gray-400 font-medium truncate w-48">{addr.address}</p>
                                                </div>
                                                <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                                    <ArrowRight className="w-4 h-4" />
                                                </div>
                                            </button>
                                        ))}
                                        <Link to="/profile/addresses" className="p-6 glass bg-slate-50 border border-dashed border-gray-200 rounded-3xl text-center flex flex-col items-center justify-center gap-2 text-gray-400 hover:text-primary hover:border-primary/50 transition-all group">
                                            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
                                            <span className="font-black text-[10px] uppercase tracking-widest">Manage All Addresses</span>
                                        </Link>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-10">
                        <div className="glass p-12 rounded-[3.5rem] bg-white border border-gray-100 shadow-2xl shadow-dark/5 space-y-8">
                            <h3 className="text-xl font-black text-dark uppercase tracking-tighter italic">Shipping Information</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Recipient Name</label>
                                    <div className="relative group">
                                        <User className="absolute left-4 top-4 w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                                        <input
                                            name="fullName"
                                            value={formData.fullName}
                                            required
                                            className="w-full h-14 pl-12 pr-6 bg-slate-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary focus:shadow-xl focus:shadow-primary/5 outline-none transition-all"
                                            onChange={handleChange}
                                            placeholder="Full legal name"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Contact Phone</label>
                                    <div className="relative group">
                                        <Phone className="absolute left-4 top-4 w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                                        <input
                                            name="phone"
                                            value={formData.phone}
                                            required
                                            className="w-full h-14 pl-12 pr-6 bg-slate-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary focus:shadow-xl focus:shadow-primary/5 outline-none transition-all"
                                            onChange={handleChange}
                                            placeholder="+216 ..."
                                        />
                                    </div>
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Delivery Address</label>
                                    <div className="relative group">
                                        <MapPin className="absolute left-4 top-4 w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                                        <input
                                            name="address"
                                            value={formData.address}
                                            required
                                            className="w-full h-14 pl-12 pr-6 bg-slate-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary focus:shadow-xl focus:shadow-primary/5 outline-none transition-all"
                                            onChange={handleChange}
                                            placeholder="Street, Block, Building..."
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">City / Gov</label>
                                    <div className="relative group">
                                        <Truck className="absolute left-4 top-4 w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                                        <input
                                            name="city"
                                            value={formData.city}
                                            required
                                            className="w-full h-14 pl-12 pr-6 bg-slate-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary focus:shadow-xl focus:shadow-primary/5 outline-none transition-all"
                                            onChange={handleChange}
                                            placeholder="City name"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-6 p-8 bg-dark rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[40px] group-hover:bg-primary/20 transition-all duration-700"></div>
                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary relative z-10 border border-white/10 shadow-inner">
                                <CheckCircle2 className="w-8 h-8" />
                            </div>
                            <div className="relative z-10">
                                <h4 className="text-white font-black text-xl tracking-tighter uppercase italic">Pay on Delivery</h4>
                                <p className="text-gray-400 text-xs font-medium">Verify your package upon arrival. Currently the only supported method.</p>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary h-20 rounded-[2.2rem] font-black text-xl flex items-center justify-center gap-4 shadow-2xl shadow-primary/30 hover:scale-[1.01] transition-all group"
                        >
                            {loading ? <Loader className="w-8 h-8 animate-spin" /> : (
                                <>
                                    <span>Proceed to Final Order</span>
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="space-y-8">
                    <div className="glass p-10 rounded-[3.5rem] bg-white border border-gray-100 shadow-xl overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                        <h2 className="text-xl font-black text-dark uppercase tracking-tighter mb-8 italic relative z-10">Cart Snapshot</h2>

                        <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar relative z-10">
                            {cartItems.map(item => (
                                <div key={item._id} className="flex justify-between items-center group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-slate-50 rounded-2xl p-1.5 border border-gray-50 flex items-center justify-center group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                                            <img src={getImageUrl(item.images[0])} alt="" className="w-full h-full object-contain" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="font-black text-dark text-sm leading-none truncate w-32 uppercase tracking-tighter">{item.name}</p>
                                            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Qty: {Number(item.quantity) || 0}</p>
                                        </div>
                                    </div>
                                    <span className="font-black text-dark text-sm italic">{((Number(item.price) || 0) * (Number(item.quantity) || 0)).toFixed(2)} TND</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 pt-8 border-t border-gray-100 space-y-4 relative z-10">
                            <div className="flex justify-between items-center text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                                <span>Items Subtotal</span>
                                <span>{itemsTotal.toFixed(2)} TND</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                                <span>Logistic Fees</span>
                                <span>{SHIPPING_FEE.toFixed(2)} TND</span>
                            </div>
                            <div className="flex justify-between items-end pt-6 border-t-2 border-primary/10">
                                <span className="text-dark font-black text-xs uppercase tracking-widest leading-none">Grand Total</span>
                                <div className="text-right">
                                    <span className="text-4xl font-black text-primary leading-none tracking-tighter italic">{totalPrice.toFixed(2)}</span>
                                    <span className="text-primary font-black text-[10px] ml-1 uppercase">TND</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 rounded-[2.5rem] bg-indigo-50 border border-indigo-100 flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white border border-indigo-200 flex items-center justify-center text-indigo-600 shrink-0">
                            <Truck className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                            <h4 className="font-black text-indigo-900 text-xs uppercase tracking-widest">Global Delivery</h4>
                            <p className="text-[10px] text-indigo-600 font-medium leading-relaxed italic">Fast & reliable delivery to your doorstep within 48-72 hours.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
