import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MapPin, Plus, Trash2, CheckCircle2,
    X, MapPinned, MoreVertical, ShieldCheck,
    Navigation, Phone, User, Home, Loader2,
    ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../api';
import useAuthStore from '../store/useAuthStore';
import toast from 'react-hot-toast';

const UserAddresses = () => {
    const { user, setUser } = useAuthStore();
    const [addresses, setAddresses] = useState(user?.addresses || []);
    const [isAdding, setIsAdding] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        address: '',
        city: '',
        isDefault: false
    });

    useEffect(() => {
        const fetchAddresses = async () => {
            try {
                const { data } = await API.get('/users/addresses');
                setAddresses(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAddresses();
    }, []);

    const handleAddAddress = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await API.post('/users/addresses', formData);
            setAddresses(data);
            setIsAdding(false);
            setFormData({ fullName: '', phone: '', address: '', city: '', isDefault: false });
            toast.success('Address added successfully');

            // Update local user store to keep synchronization
            const updatedUser = { ...user, addresses: data };
            setUser(updatedUser, updatedUser.token);
        } catch (err) {
            toast.error('Failed to add address');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this address?')) return;
        try {
            const { data } = await API.delete(`/users/addresses/${id}`);
            setAddresses(data);
            toast.success('Address removed');
            const updatedUser = { ...user, addresses: data };
            setUser(updatedUser, updatedUser.token);
        } catch (err) {
            toast.error('Deletion failed');
        }
    };

    const handleSetDefault = async (id) => {
        try {
            const { data } = await API.put(`/users/addresses/${id}/default`);
            setAddresses(data);
            toast.success('Default address updated');
            const updatedUser = { ...user, addresses: data };
            setUser(updatedUser, updatedUser.token);
        } catch (err) {
            toast.error('Update failed');
        }
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4">
                    <Link to="/profile" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors mb-4">
                        <ArrowLeft className="w-3 h-3" /> Back to Dashboard
                    </Link>
                    <div className="inline-flex items-center gap-2 bg-purple-50 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-purple-600 border border-purple-100">
                        <MapPinned className="w-3 h-3" /> Address Management
                    </div>
                    <h1 className="text-6xl font-black tracking-tighter uppercase leading-none">
                        YOUR <span className="text-dark">ADDRESSES.</span>
                    </h1>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Manage multiple shipping locations for your convenience.</p>
                </div>

                <button
                    onClick={() => setIsAdding(true)}
                    className="h-16 px-10 bg-dark text-white rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-primary shadow-2xl shadow-dark/10 transition-all group"
                >
                    <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-500" />
                    New Delivery Point
                </button>
            </div>

            {/* Address Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {addresses.length === 0 && !isAdding && (
                    <div className="md:col-span-2 lg:col-span-3 py-24 glass rounded-[4rem] text-center space-y-4 border-dashed border-gray-200">
                        <MapPin className="w-12 h-12 text-gray-200 mx-auto" />
                        <h3 className="text-xl font-black text-gray-400 uppercase tracking-tighter">No addresses found</h3>
                        <p className="text-gray-400 text-sm font-medium">Add a shipping point to speed up your checkout process.</p>
                    </div>
                )}

                {addresses.map((addr) => (
                    <motion.div
                        layout
                        key={addr._id}
                        className={`group glass p-8 rounded-[3rem] border transition-all duration-300 relative ${addr.isDefault
                                ? 'bg-white border-primary/30 shadow-2xl shadow-primary/5'
                                : 'bg-white border-gray-100 hover:border-primary/20 hover:shadow-xl'
                            }`}
                    >
                        {addr.isDefault && (
                            <div className="absolute top-6 right-6">
                                <div className="bg-primary/10 text-primary p-2 rounded-xl border border-primary/20">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                            </div>
                        )}

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${addr.isDefault ? 'bg-primary text-white' : 'bg-gray-50 text-gray-400'}`}>
                                    <Home className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-black text-dark uppercase tracking-tight text-lg leading-tight truncate w-40">{addr.fullName}</h4>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{addr.city}</p>
                                </div>
                            </div>

                            <div className="space-y-3 pt-4 border-t border-gray-50">
                                <div className="flex gap-3 text-sm text-gray-600 font-medium leading-relaxed">
                                    <MapPin className="w-4 h-4 mt-1 text-gray-300 shrink-0" />
                                    <span>{addr.address}</span>
                                </div>
                                <div className="flex gap-3 text-sm text-gray-600 font-medium">
                                    <Phone className="w-4 h-4 text-gray-300 shrink-0" />
                                    <span>{addr.phone}</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-6">
                                {!addr.isDefault ? (
                                    <button
                                        onClick={() => handleSetDefault(addr._id)}
                                        className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors"
                                    >
                                        Set as Standard
                                    </button>
                                ) : (
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary italic">Primary Point</span>
                                )}
                                <button
                                    onClick={() => handleDelete(addr._id)}
                                    className="p-3 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Add Address Modal Overlay */}
            <AnimatePresence>
                {isAdding && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsAdding(false)}
                            className="absolute inset-0 bg-dark/60 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="w-full max-w-xl bg-white rounded-[3.5rem] shadow-2xl relative z-[110] overflow-hidden"
                        >
                            <div className="p-12 space-y-8">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <h2 className="text-3xl font-black text-dark uppercase tracking-tighter italic">New Address</h2>
                                        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Add your shipping details below.</p>
                                    </div>
                                    <button
                                        onClick={() => setIsAdding(false)}
                                        className="p-4 bg-gray-50 rounded-2xl text-gray-400 hover:text-dark transition-all"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <form onSubmit={handleAddAddress} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                                            <div className="relative">
                                                <User className="absolute left-4 top-4 w-4 h-4 text-gray-300" />
                                                <input
                                                    required
                                                    type="text"
                                                    value={formData.fullName}
                                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                                    className="w-full h-12 pl-12 pr-6 bg-slate-50 border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary outline-none transition-all shadow-inner"
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-4 w-4 h-4 text-gray-300" />
                                                <input
                                                    required
                                                    type="text"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    className="w-full h-12 pl-12 pr-6 bg-slate-50 border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary outline-none transition-all shadow-inner"
                                                    placeholder="+216 ..."
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Street Address</label>
                                        <div className="relative">
                                            <Navigation className="absolute left-4 top-4 w-4 h-4 text-gray-300" />
                                            <input
                                                required
                                                type="text"
                                                value={formData.address}
                                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                                className="w-full h-12 pl-12 pr-6 bg-slate-50 border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary outline-none transition-all shadow-inner"
                                                placeholder="Street, Apartment, Block..."
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">City / Region</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-4 w-4 h-4 text-gray-300" />
                                            <input
                                                required
                                                type="text"
                                                value={formData.city}
                                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                className="w-full h-12 pl-12 pr-6 bg-slate-50 border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary outline-none transition-all shadow-inner"
                                                placeholder="Tunis, Ariana..."
                                            />
                                        </div>
                                    </div>

                                    <label className="flex items-center gap-3 cursor-pointer group w-fit">
                                        <div className="relative">
                                            <input
                                                type="checkbox"
                                                checked={formData.isDefault}
                                                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                                                className="sr-only"
                                            />
                                            <div className={`w-10 h-5 rounded-full transition-colors ${formData.isDefault ? 'bg-primary' : 'bg-gray-200'}`}></div>
                                            <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${formData.isDefault ? 'translate-x-5' : 'translate-x-0'}`}></div>
                                        </div>
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-dark transition-colors">Set as default shipping point</span>
                                    </label>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full h-16 bg-dark text-white rounded-3xl text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-2 hover:bg-primary transition-all shadow-2xl shadow-dark/10"
                                    >
                                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Confirm New Entry'}
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UserAddresses;
