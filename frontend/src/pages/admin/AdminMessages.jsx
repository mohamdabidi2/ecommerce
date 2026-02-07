import React, { useEffect, useState } from 'react';
import {
    MessageSquare,
    Trash2,
    Mail,
    User,
    Clock,
    Loader,
    Search,
    Filter,
    Eye,
    Calendar,
    XCircle,
    ArrowUpRight,
    Send,
    Archive
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../../api';

const AdminMessages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMessage, setSelectedMessage] = useState(null);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const { data } = await API.get('/contact');
            setMessages(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Executing Archive: Are you sure you want to remove this inquiry from the archive?')) {
            try {
                await API.delete(`/contact/${id}`);
                setMessages(messages.filter(m => m._id !== id));
                if (selectedMessage?._id === id) setSelectedMessage(null);
            } catch (err) {
                alert('Archive failure.');
            }
        }
    };

    const filteredMessages = messages.filter(msg => {
        const matchesSearch =
            msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            msg.message.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesSearch;
    });

    if (loading) return (
        <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
            <Loader className="w-10 h-10 animate-spin text-primary" />
            <p className="text-gray-400 font-black uppercase tracking-[0.2em] text-xs">Loading Messages...</p>
        </div>
    );

    return (
        <div className="space-y-12">
            {/* Command Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 px-4">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 bg-dark text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                        <Mail className="w-3 h-3 text-luxury-gold" /> Customer Messages
                    </div>
                    <h1 className="text-6xl font-black tracking-tighter italic uppercase">MESSAGE <span className="text-primary not-italic">MANAGEMENT.</span></h1>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search by Name, Email or Content..."
                            className="pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl text-xs font-bold w-full sm:w-64 shadow-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="glass px-8 py-3 rounded-2xl border-gray-100 flex items-center gap-4 bg-white/50">
                        <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Total Messages</span>
                        <span className="text-2xl font-black text-primary">{messages.length}</span>
                    </div>
                </div>
            </div>

            {/* Inquiry Table */}
            <div className="glass overflow-hidden rounded-[3rem] border-gray-100 bg-white shadow-2xl mx-4">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-gray-100">
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Name</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Email</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Date</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Message Preview</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredMessages.map((msg) => (
                                <tr key={msg._id} className="group hover:bg-slate-50/30 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-gray-400 font-black text-xs group-hover:bg-primary group-hover:text-white transition-all">
                                                {msg.name?.charAt(0)}
                                            </div>
                                            <p className="text-sm font-bold text-dark leading-tight">{msg.name}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-xs text-gray-500 font-medium tracking-tight bg-slate-50 px-3 py-1 rounded-full inline-block">{msg.email}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2.5">
                                            <Calendar className="w-3.5 h-3.5 text-gray-300" />
                                            <span className="text-xs font-bold text-gray-600">
                                                {new Date(msg.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-xs text-gray-400 font-medium truncate max-w-[200px] italic">"{msg.message}"</p>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex justify-end gap-2 text-right">
                                            <button
                                                onClick={() => setSelectedMessage(msg)}
                                                className="p-3 bg-white border border-gray-100 rounded-xl text-dark hover:bg-dark hover:text-white hover:border-dark transition-all shadow-sm"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(msg._id)}
                                                className="p-3 bg-white border border-gray-100 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                                            >
                                                <Archive className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredMessages.length === 0 && (
                    <div className="py-32 text-center space-y-6">
                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-gray-200">
                            <MessageSquare className="w-10 h-10" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-2xl font-black italic tracking-tighter uppercase text-gray-300">No Messages Found.</h3>
                            <p className="text-gray-400 font-medium">Your inquiry log is currently clear.</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Message Audit Modal */}
            <AnimatePresence>
                {selectedMessage && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedMessage(null)}
                            className="absolute inset-0 bg-dark/60 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                            className="relative w-full max-w-4xl bg-white rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row h-full max-h-[75vh]"
                        >
                            {/* Modal Left: Signal Payload */}
                            <div className="flex-grow p-12 overflow-y-auto custom-scrollbar flex flex-col">
                                <div className="flex justify-between items-start mb-12">
                                    <div className="space-y-1">
                                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Message Content</span>
                                        <h2 className="text-4xl font-black tracking-tighter uppercase italic">From: {selectedMessage.name}</h2>
                                    </div>
                                    <button onClick={() => setSelectedMessage(null)} className="p-4 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors">
                                        <XCircle className="w-6 h-6 text-gray-400" />
                                    </button>
                                </div>

                                <div className="space-y-8 flex-grow">
                                    <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-gray-100 shadow-inner relative">
                                        <div className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg transform -rotate-12 border border-blue-50">
                                            <Send className="w-6 h-6 text-primary" />
                                        </div>
                                        <p className="text-dark font-medium leading-[2] text-lg italic select-text">
                                            "{selectedMessage.message}"
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                                            <Calendar className="w-5 h-5 text-gray-300" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Message Sent On</p>
                                            <p className="text-xs font-bold text-dark">{new Date(selectedMessage.createdAt).toLocaleString()}</p>
                                        </div>
                                    </div>
                                    <a
                                        href={`mailto:${selectedMessage.email}`}
                                        className="btn-primary py-3 px-8 text-[10px] tracking-[0.2em] font-black flex items-center gap-3"
                                    >
                                        SEND REPLY <ArrowUpRight className="w-3.5 h-3.5" />
                                    </a>
                                </div>
                            </div>

                            {/* Modal Right: Logistics & Metadata */}
                            <div className="w-full md:w-[320px] bg-dark p-12 text-white flex flex-col items-center justify-center text-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full filter blur-[100px]"></div>

                                <div className="relative z-10 space-y-12">
                                    <div className="space-y-4">
                                        <div className="w-24 h-24 rounded-[2rem] bg-white/5 border border-white/10 mx-auto flex items-center justify-center">
                                            <User className="w-10 h-10 text-luxury-gold" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-relaxed">Sender Information</p>
                                            <p className="text-lg font-black tracking-tight uppercase truncate max-w-[200px]">{selectedMessage.name}</p>
                                        </div>
                                    </div>

                                    <div className="pt-10 border-t border-white/10 space-y-8">
                                        <div className="space-y-2">
                                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic decoration-primary decoration-2 underline">Sender Email</p>
                                            <p className="text-xs font-bold text-gray-400">{selectedMessage.email}</p>
                                        </div>

                                        <button
                                            onClick={() => handleDelete(selectedMessage._id)}
                                            className="w-full py-5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 rounded-3xl text-[10px] font-black uppercase tracking-[0.3em] transition-all"
                                        >
                                            Archive Message
                                        </button>
                                    </div>
                                </div>

                                <div className="relative z-10 mt-auto pt-10 opacity-30">
                                    <ShieldCheck className="w-8 h-8 mx-auto mb-2 text-gray-500" />
                                    <p className="text-[8px] font-black tracking-[0.4em] uppercase">Intelligence Node V4.0</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Aesthetic Glow */}
            <div className="fixed -bottom-32 -right-32 w-96 h-96 bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none"></div>
        </div>
    );
};

// Internal Shield Component
const ShieldCheck = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

export default AdminMessages;
