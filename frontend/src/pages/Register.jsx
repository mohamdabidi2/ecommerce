import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Loader, ShieldCheck } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import API from '../api';

const Register = () => {
    const navigate = useNavigate();
    const { setUser } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await API.post('/users', formData);
            setUser(data.user, data.token);
            navigate('/');
        } catch (err) {
            alert(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-900 font-sans">
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-secondary rounded-full filter blur-[150px] opacity-[0.05]"></div>
            <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-primary rounded-full filter blur-[120px] opacity-[0.08]"></div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-dark p-12 rounded-[4rem] w-full max-w-lg relative z-10 shadow-3xl text-white"
            >
                <div className="text-center mb-10 space-y-4">
                    <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-light px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-primary/20 mb-2">
                        <ShieldCheck className="w-3 h-3" /> Secure Enrollment
                    </div>
                    <h2 className="text-5xl font-black tracking-tighter leading-none">JOIN THE <br /> CIRCLE.</h2>
                    <p className="text-gray-400 font-medium text-lg">Exclusivity awaits you.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Legal Name</label>
                        <div className="relative group">
                            <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                            <input
                                type="text" required placeholder="Johnathan Doe"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder:text-white/20"
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Digital Mail</label>
                        <div className="relative group">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                            <input
                                type="email" required placeholder="john@elite.com"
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
                                <span>Create Account</span>
                                <ArrowRight className="w-6 h-6" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-10 pt-8 border-t border-white/10 text-center">
                    <p className="text-gray-500 font-bold mb-2 uppercase text-xs">Already have access?</p>
                    <Link to="/login" className="text-primary-light font-black hover:underline text-lg">
                        Sign In Now
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
