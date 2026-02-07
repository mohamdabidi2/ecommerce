import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Mail, Lock, User, ArrowRight, Loader, ShieldCheck, LogIn } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import API from '../api';

const AuthModal = () => {
    const navigate = useNavigate();
    const { authModal, setAuthModal, setUser } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    if (!authModal.isOpen) return null;

    const isLogin = authModal.view === 'login';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const endpoint = isLogin ? '/users/login' : '/users';
            const { data } = await API.post(endpoint, formData);

            setUser(data.user || data, data.token);
            setAuthModal(false);

            // Redirect based on role
            const role = data.user?.role || data.role;
            if (role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/profile');
            }
        } catch (err) {
            alert(err.response?.data?.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setAuthModal(false)}
                className="absolute inset-0 bg-dark/60 backdrop-blur-xl"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="glass-dark p-12 rounded-[4rem] w-full max-w-lg relative z-10 shadow-3xl text-white border border-white/10"
            >
                <button
                    onClick={() => setAuthModal(false)}
                    className="absolute top-8 right-8 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="text-center mb-10 space-y-4">
                    <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-light px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-primary/20 mb-2">
                        <ShieldCheck className="w-3 h-3" /> Secure Access
                    </div>
                    <h2 className="text-5xl font-black tracking-tighter leading-none italic uppercase">
                        {isLogin ? 'Welcome Back.' : 'Join the Circle.'}
                    </h2>
                    <p className="text-gray-400 font-medium text-lg">
                        {isLogin ? 'Access your bespoke dashboard.' : 'Exclusivity in every stitch.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <AnimatePresence mode="wait">
                        {!isLogin && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="space-y-2"
                            >
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Legal Name</label>
                                <div className="relative group">
                                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                                    <input
                                        type="text" required placeholder="Johnathan Doe"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder:text-white/20"
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Digital Mail</label>
                        <div className="relative group">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                            <input
                                type="email" required placeholder="concierge@geox.com"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder:text-white/20"
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Private Cipher</label>
                        <div className="relative group">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                            <input
                                type="password" required placeholder="••••••••"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder:text-white/20"
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit" disabled={loading}
                        className="w-full btn-primary h-16 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 mt-4"
                    >
                        {loading ? <Loader className="animate-spin" /> : (
                            <>
                                <span>{isLogin ? 'Sign In' : 'Enroll Now'}</span>
                                <ArrowRight className="w-6 h-6" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-10 pt-8 border-t border-white/10 text-center">
                    <p className="text-gray-500 font-bold mb-2 uppercase text-xs">
                        {isLogin ? "NEW TO THE ATELIER?" : "ALREADY ENROLLED?"}
                    </p>
                    <button
                        onClick={() => setAuthModal(true, isLogin ? 'register' : 'login')}
                        className="text-primary-light font-black hover:underline text-lg uppercase tracking-tight"
                    >
                        {isLogin ? 'Request Invitation' : 'Access Account'}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default AuthModal;
