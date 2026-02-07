import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ArrowRight, Loader } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import API from '../api';

const Login = () => {
    const navigate = useNavigate();
    const { setUser } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await API.post('/users/login', formData);
            setUser(data.user, data.token);
            navigate('/');
        } catch (err) {
            alert(err.response?.data?.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-900">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full filter blur-[150px] opacity-20"></div>
            <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-secondary rounded-full filter blur-[120px] opacity-10"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-dark p-12 rounded-[4rem] w-full max-w-lg relative z-10 shadow-3xl"
            >
                <div className="text-center mb-12 space-y-4">
                    <Link to="/" className="text-3xl font-black tracking-tighter text-white inline-flex items-center gap-2">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-dark">G</div>
                        <span>GEOX<span className="text-primary-light">SHOP</span></span>
                    </Link>
                    <h2 className="text-4xl font-black text-white tracking-tight">WELCOME BACK.</h2>
                    <p className="text-gray-400 font-medium">Access your elite shopping dashboard.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                            <input
                                type="email"
                                required
                                placeholder="concierge@geox.com"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder:text-white/20"
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-1">Secure Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder:text-white/20"
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-white text-dark h-16 rounded-[2rem] font-black text-lg flex items-center justify-center gap-3 transition-all hover:bg-primary-light hover:text-white group active:scale-95"
                    >
                        {loading ? <Loader className="w-6 h-6 animate-spin" /> : (
                            <>
                                <span>Sign In Now</span>
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-12 pt-8 border-t border-white/10 text-center">
                    <p className="text-gray-500 font-bold mb-4">NEW TO THE CIRCLE?</p>
                    <Link to="/register" className="text-primary-light font-black hover:underline tracking-tight text-xl">
                        Create Elite Account
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
