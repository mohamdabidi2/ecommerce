import React, { useState } from 'react';
import {
    ShieldCheck, User as UserIcon, ArrowRight, Zap,
    Target, Heart, Sparkles, LayoutDashboard,
    Camera, Save, X as CloseIcon, Loader2,
    ShoppingBag, Bell, Settings, Lock,
    CreditCard, MapPin, Package, History
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import API from '../api';
import { getImageUrl } from '../utils/imageUrl';

const Profile = () => {
    const { user, setUser } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        confirmPassword: ''
    });

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const uploadData = new FormData();
        uploadData.append('avatar', file);

        try {
            setUploading(true);
            const { data: avatarPath } = await API.post('/users/profile/upload', uploadData);
            const { data: updatedUser } = await API.put('/users/profile', { avatar: avatarPath });
            setUser(updatedUser, updatedUser.token);
        } catch (err) {
            console.error(err);
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password && formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            setLoading(true);
            const updatePayload = {
                name: formData.name,
                email: formData.email
            };
            if (formData.password) updatePayload.password = formData.password;

            const { data: updatedUser } = await API.put('/users/profile', updatePayload);
            setUser(updatedUser, updatedUser.token);
            setIsEditing(false);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const dashboardCards = [
        {
            title: "Your Orders",
            description: "Track, return, or buy items again",
            icon: Package,
            link: "/profile/orders",
            color: "text-primary",
            bg: "bg-primary/5"
        },
        {
            title: "Login & Security",
            description: "Edit login, name, and mobile number",
            icon: ShieldCheck,
            link: "/profile/settings",
            color: "text-blue-500",
            bg: "bg-blue-50"
        },
        {
            title: "Your Wishlist",
            description: "View and manage your saved items",
            icon: Heart,
            link: "/profile/wishlist",
            color: "text-secondary",
            bg: "bg-secondary/5"
        },
        {
            title: "Account Settings",
            description: "Manage notifications and preferences",
            icon: Settings,
            link: "/profile/settings",
            color: "text-gray-600",
            bg: "bg-gray-100"
        },
        {
            title: "Your Addresses",
            description: "Edit addresses for orders and gifts",
            icon: MapPin,
            link: "/profile/addresses",
            color: "text-purple-500",
            bg: "bg-purple-50"
        }
    ];

    return (
        <div className="space-y-12 pb-20">
            {/* Header / User Snapshot */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 bg-dark px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-white">
                        <Zap className="w-3 h-3 text-primary" /> Personalized Dashboard
                    </div>
                    <h1 className="text-6xl font-black tracking-tighter uppercase leading-none">
                        HELLO, <span className="text-primary">{user?.name?.split(' ')[0]}.</span>
                    </h1>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Manage your account, orders, and preferences.</p>
                </div>

                <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-3xl border border-gray-100">
                    <div className="w-16 h-16 rounded-2xl bg-white p-1 shadow-lg border border-gray-100 relative group overflow-hidden">
                        {user?.avatar ? (
                            <img src={getImageUrl(user.avatar)} alt="Avatar" className="w-full h-full object-cover rounded-xl" />
                        ) : (
                            <div className="w-full h-full bg-primary/5 flex items-center justify-center text-primary rounded-xl">
                                <UserIcon className="w-8 h-8" />
                            </div>
                        )}
                        <label className="absolute inset-0 bg-dark/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                            <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                            <Camera className="w-5 h-5 text-white" />
                        </label>
                    </div>
                    <div>
                        <h4 className="font-black text-dark uppercase tracking-tight text-lg leading-tight">{user?.name}</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{user?.email}</p>
                    </div>
                </div>
            </div>

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dashboardCards.map((card, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ y: -5 }}
                        className="group"
                    >
                        <Link to={card.link} className="block glass p-8 rounded-[2.5rem] bg-white border border-gray-100 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 relative overflow-hidden h-full">
                            <div className="flex flex-col h-full space-y-4">
                                <div className={`w-14 h-14 rounded-2xl ${card.bg} flex items-center justify-center ${card.color} shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                                    <card.icon className="w-7 h-7" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-dark uppercase tracking-tighter mb-2">{card.title}</h3>
                                    <p className="text-sm text-gray-400 font-medium leading-relaxed">{card.description}</p>
                                </div>
                                <div className="mt-auto pt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                    Manage Now <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* Account Quick Actions / Profile Edit */}
            <div className="glass p-12 rounded-[4rem] border border-gray-100 relative overflow-hidden bg-slate-50/50">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px]"></div>

                <div className="max-w-4xl mx-auto space-y-10 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-2">
                            <h3 className="text-3xl font-black tracking-tighter uppercase text-dark italic">Profile Settings</h3>
                            <p className="text-gray-400 font-medium">Update your account details and contact information.</p>
                        </div>
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className={`h-14 px-10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-2 ${isEditing ? 'bg-dark text-white' : 'bg-primary text-white shadow-xl shadow-primary/20 hover:bg-dark hover:shadow-none'
                                }`}
                        >
                            {isEditing ? <CloseIcon className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
                            {isEditing ? 'Cancel Edit' : 'Edit Profile Details'}
                        </button>
                    </div>

                    <AnimatePresence>
                        {isEditing && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-100">
                                    <div className="space-y-4">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Display Name</label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full h-14 bg-white border border-gray-200 rounded-2xl px-6 text-sm font-bold focus:border-primary outline-none transition-colors"
                                            />
                                        </div>
                                        <div className="space-y-1.5 opacity-60">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Email Address (Read Only)</label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                readOnly
                                                className="w-full h-14 bg-gray-50 border border-gray-200 rounded-2xl px-6 text-sm font-bold outline-none cursor-not-allowed"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">New Password (Optional)</label>
                                            <input
                                                type="password"
                                                value={formData.password}
                                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                className="w-full h-14 bg-white border border-gray-200 rounded-2xl px-6 text-sm font-bold focus:border-primary outline-none transition-colors"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Confirm New Password</label>
                                            <input
                                                type="password"
                                                value={formData.confirmPassword}
                                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                                className="w-full h-14 bg-white border border-gray-200 rounded-2xl px-6 text-sm font-bold focus:border-primary outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div className="md:col-span-2 flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="h-14 px-12 bg-dark text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-primary transition-all group"
                                        >
                                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />}
                                            Commit Changes
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Membership Perk Banner */}
            <div className="relative overflow-hidden p-8 md:p-12 rounded-[4rem] bg-dark text-white">
                <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-luxury-gold/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="space-y-4 max-w-xl text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-luxury-gold/20 border border-luxury-gold/30 rounded-full">
                            <Sparkles className="w-4 h-4 text-luxury-gold" />
                            <span className="text-[9px] font-black text-luxury-gold uppercase tracking-[0.3em]">Geox Elite Program</span>
                        </div>
                        <h3 className="text-4xl font-black tracking-tighter uppercase italic">UNLOCK THE EXTRAORDINARY.</h3>
                        <p className="text-gray-400 font-medium leading-relaxed">
                            As an Elite Member, you get access to private pre-sales, secret collection drops, and complimentary white-glove delivery on all orders.
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <Link to="/products" className="h-16 px-10 bg-luxury-gold text-dark rounded-full font-black text-[11px] uppercase tracking-widest flex items-center justify-center hover:bg-white transition-all shadow-2xl shadow-luxury-gold/20">
                            Explore Collections
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
