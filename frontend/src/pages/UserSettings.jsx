import React, { useState } from 'react';
import {
    Settings, User, Mail, Lock, ShieldCheck,
    Loader, Save, Fingerprint, Eye, EyeOff,
    CheckCircle2, AlertCircle, RefreshCcw, Key, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../store/useAuthStore';
import API from '../api';
import toast from 'react-hot-toast';

const UserSettings = () => {
    const { user, setUser } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        confirmPassword: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password && formData.password !== formData.confirmPassword) {
            return toast.error('Passwords do not match.');
        }

        setLoading(true);
        try {
            const { data } = await API.put('/users/profile', formData);
            setUser(data, localStorage.getItem('token'));
            toast.success('Security settings updated successfully');
            setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
        } catch (err) {
            toast.error(err.response?.data?.message || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 bg-dark px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-white">
                        <Fingerprint className="w-3 h-3 text-primary" /> Security & Identity
                    </div>
                    <h1 className="text-6xl font-black tracking-tighter uppercase leading-none">
                        ACCOUNT <span className="text-primary border-b-8 border-primary/20 pb-2">SECURITY.</span>
                    </h1>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Manage your professional credentials and access protocols.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Settings Form */}
                <div className="lg:col-span-2 space-y-8">
                    <form onSubmit={handleSubmit} className="glass p-10 md:p-14 rounded-[4rem] bg-white border border-gray-100 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

                        <div className="space-y-10 relative z-10">
                            {/* Profile Core Section */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-dark flex items-center justify-center text-white">
                                        <User className="w-4 h-4" />
                                    </div>
                                    <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-dark italic">Identity Profile</h4>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Legal Name</label>
                                        <div className="relative group">
                                            <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary transition-colors" />
                                            <input
                                                type="text" required value={formData.name}
                                                className="w-full h-16 bg-slate-50 border border-transparent rounded-2xl pl-16 pr-6 text-dark font-bold text-sm outline-none focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/5 transition-all"
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Registered Email</label>
                                        <div className="relative group cursor-not-allowed">
                                            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                                            <input
                                                type="email" readOnly value={formData.email}
                                                className="w-full h-16 bg-slate-100/50 border border-transparent rounded-2xl pl-16 pr-6 text-gray-400 font-bold text-sm outline-none cursor-not-allowed italic"
                                                title="Email cannot be changed for security reasons."
                                            />
                                            <div className="absolute right-6 top-1/2 -translate-y-1/2">
                                                <Lock className="w-4 h-4 text-gray-300" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="h-px bg-slate-100"></div>

                            {/* Authentication Section */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-dark flex items-center justify-center text-white">
                                        <Key className="w-4 h-4" />
                                    </div>
                                    <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-dark italic">Authentication Protocol</h4>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">New Access Key</label>
                                        <div className="relative group">
                                            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary transition-colors" />
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                placeholder="••••••••••••"
                                                className="w-full h-16 bg-slate-50 border border-transparent rounded-2xl pl-16 pr-14 text-dark font-bold text-sm outline-none focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/5 transition-all"
                                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 hover:text-primary transition-colors"
                                            >
                                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Confirm Access Key</label>
                                        <div className="relative group">
                                            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary transition-colors" />
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                placeholder="••••••••••••"
                                                className="w-full h-16 bg-slate-50 border border-transparent rounded-2xl pl-16 pr-6 text-dark font-bold text-sm outline-none focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/5 transition-all"
                                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Footer */}
                            <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-8 border-t border-slate-50">
                                <div className="flex items-center gap-4 text-emerald-500 bg-emerald-50 px-6 py-3 rounded-2xl">
                                    <ShieldCheck className="w-6 h-6 shrink-0" />
                                    <span className="text-[10px] font-black uppercase tracking-widest leading-none">Security Encryption Active</span>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full sm:w-auto h-20 px-12 bg-dark text-white rounded-3xl text-[11px] font-black uppercase tracking-[0.2em] hover:bg-primary transition-all shadow-2xl shadow-dark/10 flex items-center justify-center gap-4 relative overflow-hidden group/submit"
                                >
                                    <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover/submit:translate-x-0 transition-transform duration-500"></div>
                                    {loading ? (
                                        <RefreshCcw className="w-5 h-5 animate-spin relative z-10" />
                                    ) : (
                                        <>
                                            <Save className="w-5 h-5 relative z-10" />
                                            <span className="relative z-10">Synchronize Settings</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>

                {/* Sidebar Info/Status */}
                <div className="space-y-10">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-dark flex items-center justify-center text-white">
                            <ShieldCheck className="w-4 h-4" />
                        </div>
                        <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-dark italic">Account Status</h4>
                    </div>

                    <div className="glass p-10 rounded-[3.5rem] bg-white border border-gray-100 shadow-xl space-y-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>

                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 bg-dark rounded-[2.2rem] flex items-center justify-center shadow-xl rotate-3 group-hover:rotate-0 transition-transform">
                                <img src={user?.avatar} className="w-full h-full object-cover rounded-[2rem] p-1" alt="" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-black text-dark text-xl uppercase tracking-tighter leading-none italic">{user?.name}</h3>
                                <p className="text-[10px] font-black text-primary uppercase tracking-widest">Elite Member</p>
                            </div>
                        </div>

                        <div className="space-y-6 pt-6 border-t border-slate-50">
                            {[
                                { label: 'Two-Factor Auth', status: 'Deactivated', color: 'orange' },
                                { label: 'Device History', status: 'Secured', color: 'emerald' },
                                { label: 'Session Integrity', status: 'Stable', color: 'blue' }
                            ].map((item) => (
                                <div key={item.label} className="flex justify-between items-center group cursor-help">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-dark transition-colors">{item.label}</p>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-1.5 h-1.5 rounded-full bg-${item.color}-500 animate-pulse`}></div>
                                        <p className={`text-[10px] font-black text-${item.color}-600 uppercase tracking-widest leading-none`}>{item.status}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <div className="p-6 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex items-start gap-4 ring-1 ring-white">
                                <AlertCircle className="w-5 h-5 text-gray-300 shrink-0 mt-0.5" />
                                <div className="space-y-1">
                                    <h5 className="font-black text-dark text-[10px] uppercase tracking-widest">Policy Update</h5>
                                    <p className="text-[10px] text-gray-500 font-medium leading-relaxed italic">Changes to your security credentials require session re-validation.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Support */}
                    <div className="p-10 rounded-[3rem] bg-dark text-white shadow-2xl relative overflow-hidden group cursor-pointer hover:bg-primary transition-all duration-700">
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0 transition-all duration-700"></div>
                        <div className="relative z-10 space-y-4">
                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all">
                                <Info className="w-6 h-6" />
                            </div>
                            <div className="space-y-1">
                                <h4 className="text-sm font-black uppercase tracking-widest">Need Assistance?</h4>
                                <p className="text-[10px] opacity-60 font-medium leading-relaxed italic">Our security team is available 24/7 for account recovery and protection inquiries.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserSettings;
