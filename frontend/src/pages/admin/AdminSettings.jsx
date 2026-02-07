import React, { useState, useEffect } from 'react';
import { ShieldCheck, User as UserIcon, Zap, TrendingUp, Users, ShieldAlert, Key, Globe, Mail, Calendar, Camera, Save, X as CloseIcon, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import useAuthStore from '../../store/useAuthStore';
import API from '../../api';
import { getImageUrl } from '../../utils/imageUrl';

const AdminSettings = () => {
    const { user, setUser } = useAuthStore();
    const [stats, setStats] = useState(null);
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

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await API.get('/dashboard/stats');
                setStats(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="max-w-4xl mx-auto space-y-12 pb-20 px-4">
            {/* Command Header */}
            <div className="space-y-4 text-center">
                <div className="inline-flex items-center gap-2 bg-dark text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mx-auto">
                    <ShieldCheck className="w-3 h-3 text-primary-light" /> System Configuration
                </div>
                <h1 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase leading-none">ADMIN <br /> <span className="text-dark">SETTINGS.</span></h1>
            </div>

            <div className="space-y-10">
                {/* Section: Administrative Identity */}
                <div className="glass p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[4rem] bg-dark text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/20 rounded-full filter blur-[100px]"></div>
                    <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center text-center md:text-left">
                        <div className="relative group">
                            {user?.avatar ? (
                                <img src={getImageUrl(user.avatar)} alt="Avatar" className="w-32 h-32 rounded-[2.5rem] object-cover border-4 border-white/10 shadow-2xl" />
                            ) : (
                                <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-5xl font-black shadow-2xl border-4 border-white/10">
                                    {user?.name?.[0]}
                                </div>
                            )}
                            <label className="absolute inset-0 flex items-center justify-center bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem] cursor-pointer">
                                <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                                {uploading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Camera className="w-8 h-8" />}
                            </label>
                            <p className="md:hidden mt-4 text-[10px] font-black uppercase tracking-widest text-primary-light">Change Avatar</p>
                        </div>

                        <div className="space-y-6 flex-grow w-full">
                            {!isEditing ? (
                                <div className="space-y-8">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">Administrator</p>
                                        <h3 className="text-3xl sm:text-5xl font-black italic tracking-tighter">{user?.name}</h3>
                                        <div className="flex items-center justify-center md:justify-start gap-4 mt-2">
                                            <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-[10px] font-black text-primary-light uppercase tracking-widest">Root Admin</span>
                                            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div> Active Session
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10 w-full">
                                        <div className="space-y-2">
                                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                                <Mail className="w-3 h-3" /> Email Address
                                            </p>
                                            <p className="text-xl font-bold font-mono tracking-tight">{user?.email}</p>
                                        </div>
                                        <div className="flex items-end md:justify-end">
                                            <button
                                                onClick={() => setIsEditing(true)}
                                                className="px-8 h-12 bg-white text-dark rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all transform active:scale-95"
                                            >
                                                Edit Profile
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-8 w-full">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2 text-left">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Full Name</label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none transition-all font-bold placeholder:text-gray-600"
                                            />
                                        </div>
                                        <div className="space-y-2 text-left">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Email Address</label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none transition-all font-bold"
                                            />
                                        </div>
                                        <div className="space-y-2 text-left">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">New Password</label>
                                            <input
                                                type="password"
                                                placeholder="••••••••"
                                                value={formData.password}
                                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none transition-all font-bold"
                                            />
                                        </div>
                                        <div className="space-y-2 text-left">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Key Verification</label>
                                            <input
                                                type="password"
                                                placeholder="••••••••"
                                                value={formData.confirmPassword}
                                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none transition-all font-bold"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex gap-4 pt-4">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex-grow bg-primary hover:bg-primary-dark text-white h-14 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 transition-all shadow-xl shadow-primary/20 active:scale-[0.98]"
                                        >
                                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-4 h-4" />} Save Changes
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsEditing(false)}
                                            className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all border border-white/10 group"
                                        >
                                            <CloseIcon className="w-6 h-6 text-gray-400 group-hover:text-white" />
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Section: Operational Stats Placeholder / System Integrity */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass p-8 rounded-[2.5rem] border-gray-100 flex items-center gap-6 group hover:border-dark transition-all cursor-not-allowed opacity-50">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-dark group-hover:bg-dark group-hover:text-white transition-all shrink-0">
                        <Globe className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-black text-dark uppercase tracking-tight text-sm">Localization</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Store Defaults</p>
                    </div>
                </div>
                <div className="glass p-8 rounded-[2.5rem] border-gray-100 flex items-center gap-6 group hover:border-primary transition-all cursor-not-allowed opacity-50">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-dark group-hover:bg-primary group-hover:text-white transition-all shrink-0">
                        <Zap className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-black text-dark uppercase tracking-tight text-sm">Performance</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Cache & Assets</p>
                    </div>
                </div>
                <div className="glass p-8 rounded-[2.5rem] border-gray-100 flex items-center gap-6 group hover:border-luxury-gold transition-all cursor-not-allowed opacity-50">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-dark group-hover:bg-luxury-gold group-hover:text-white transition-all shrink-0">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-black text-dark uppercase tracking-tight text-sm">Notifications</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Alert Protocols</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
