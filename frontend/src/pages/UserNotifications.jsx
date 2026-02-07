import React, { useEffect, useState } from 'react';
import {
    Bell, Sparkles, CheckCircle2, Clock,
    Trash2, ArrowRight, Info, AlertTriangle,
    Mail, Zap, SlidersHorizontal, CheckCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import API from '../api';

const UserNotifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, unread, order, system

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const { data } = await API.get('/users/notifications');
                setNotifications(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchNotifications();
    }, []);

    const markAsRead = async (id) => {
        try {
            await API.put(`/users/notifications/${id}/read`);
            setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
        } catch (err) {
            console.error(err);
        }
    };

    const markAllAsRead = async () => {
        const unreadIds = notifications.filter(n => !n.isRead).map(n => n._id);
        if (unreadIds.length === 0) return;

        try {
            await Promise.all(unreadIds.map(id => API.put(`/users/notifications/${id}/read`)));
            setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        } catch (err) {
            console.error(err);
        }
    };

    const filteredNotifications = notifications.filter(n => {
        if (filter === 'unread') return !n.isRead;
        if (filter === 'order') return n.type === 'order';
        if (filter === 'system') return n.type === 'system';
        return true;
    });

    const getIcon = (type) => {
        switch (type) {
            case 'order': return <CheckCircle2 className="w-6 h-6" />;
            case 'alert': return <AlertTriangle className="w-6 h-6" />;
            case 'promo': return <Zap className="w-6 h-6" />;
            default: return <Bell className="w-6 h-6" />;
        }
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 bg-dark px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-white">
                        <Mail className="w-3 h-3 text-primary" /> Transmission Center
                    </div>
                    <h1 className="text-6xl font-black tracking-tighter uppercase leading-none">
                        YOUR <span className="text-primary border-b-8 border-primary/20 pb-2">ALERTS.</span>
                    </h1>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Stay synchronized with your order status and exclusive releases.</p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-gray-100">
                        {['all', 'unread', 'order'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-dark text-white shadow-xl' : 'text-gray-400 hover:text-dark'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={markAllAsRead}
                        className="h-14 px-8 bg-white border border-gray-100 text-dark rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all flex items-center gap-2 shadow-sm"
                    >
                        <CheckCheck className="w-4 h-4" /> Mark All Read
                    </button>
                </div>
            </div>

            {/* Notifications Feed */}
            {loading ? (
                <div className="py-32 flex flex-col items-center justify-center space-y-4 glass rounded-[4rem]">
                    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-400 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Retrieving Logs...</p>
                </div>
            ) : filteredNotifications.length === 0 ? (
                <div className="py-32 glass rounded-[4rem] text-center space-y-8 bg-slate-50/50 border-dashed border-gray-200">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto shadow-xl ring-1 ring-gray-100">
                        <SlidersHorizontal className="w-10 h-10 text-gray-100" />
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-4xl font-black italic tracking-tighter uppercase text-gray-300 leading-none">TRANSMISSIONS CLEAR.</h3>
                        <p className="text-gray-400 font-medium max-w-xs mx-auto text-sm leading-relaxed">
                            No notifications match your current filter. You're completely up to date.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="max-w-4xl space-y-4 relative">
                    <div className="absolute left-10 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-100 to-transparent hidden sm:block"></div>

                    <AnimatePresence mode="popLayout">
                        {filteredNotifications.map((notif, i) => (
                            <motion.div
                                key={notif._id}
                                layout
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                                className={`relative group/notif flex items-start gap-8 p-8 rounded-[3rem] transition-all duration-500 border ${notif.isRead
                                        ? 'bg-white/40 border-gray-50 opacity-70 grayscale-[0.5]'
                                        : 'bg-white border-primary/20 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] ring-1 ring-primary/5'
                                    }`}
                            >
                                {/* Status Indicator Dot */}
                                {!notif.isRead && (
                                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_rgba(var(--primary-rgb),0.5)] border-4 border-white z-20"></div>
                                )}

                                {/* Icon Frame */}
                                <div className={`w-20 h-20 rounded-[2.2rem] flex items-center justify-center shrink-0 transition-transform duration-500 group-hover/notif:scale-110 relative ${notif.isRead
                                        ? 'bg-slate-50 text-gray-300'
                                        : 'bg-dark text-primary shadow-2xl shadow-dark/10'
                                    }`}>
                                    {getIcon(notif.type)}
                                    <div className="absolute inset-0 border border-white/10 rounded-[2.2rem]"></div>
                                </div>

                                <div className="flex-grow space-y-4 py-2">
                                    <div className="flex justify-between items-start gap-10">
                                        <div className="space-y-1">
                                            <p className={`text-lg font-black leading-tight tracking-tight uppercase ${notif.isRead ? 'text-gray-400' : 'text-dark underline decoration-primary/20 decoration-2 underline-offset-4'}`}>
                                                {notif.message}
                                            </p>
                                            <div className="flex items-center gap-3 text-[10px] font-black text-gray-300 uppercase tracking-widest">
                                                <Clock className="w-3.5 h-3.5" />
                                                <span>{new Date(notif.createdAt).toLocaleDateString()}</span>
                                                <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                                                <span>{new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                        </div>

                                        {!notif.isRead && (
                                            <button
                                                onClick={() => markAsRead(notif._id)}
                                                className="h-10 px-6 bg-slate-50 border border-gray-100 text-gray-500 hover:bg-dark hover:text-white rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shrink-0"
                                            >
                                                Dismiss
                                            </button>
                                        )}
                                    </div>

                                    {!notif.isRead && notif.type === 'order' && (
                                        <Link
                                            to="/profile/orders"
                                            className="inline-flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest hover:translate-x-1 transition-transform"
                                        >
                                            Track Shipment <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    )}
                                </div>

                                {/* Subtle Highlight effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover/notif:opacity-100 transition-opacity rounded-[3rem] pointer-events-none"></div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {/* Info Box */}
            <div className="max-w-4xl p-10 rounded-[3rem] bg-gray-50 border border-gray-100 flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shrink-0">
                    <Info className="w-5 h-5 text-dark" />
                </div>
                <div className="space-y-2">
                    <h4 className="text-[11px] font-black text-dark uppercase tracking-widest leading-none">Transmission Protocol</h4>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed italic">
                        Notifications are automatically purged after 30 days to maintain optimal session performance. Stay updated with real-time status alerts for all your luxury acquisitions.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default UserNotifications;
