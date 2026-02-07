import React, { useEffect, useState } from 'react';
import {
    Users,
    Trash2,
    Mail,
    Shield,
    User as UserIcon,
    Loader,
    Search,
    Filter,
    MoreHorizontal,
    Calendar,
    ShieldCheck,
    ArrowUpRight,
    XCircle,
    Fingerprint,
    Activity,
    Lock,
    Edit3,
    Check,
    X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../../api';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('All');
    const [selectedMember, setSelectedMember] = useState(null);
    const [editingMember, setEditingMember] = useState(null);
    const [editForm, setEditForm] = useState({ name: '', email: '', role: '' });
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const { data } = await API.get('/users');
            setUsers(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Confirm Deletion: Are you sure you want to remove this user?')) {
            try {
                await API.delete(`/users/${id}`);
                setUsers(users.filter(u => u._id !== id));
                if (selectedMember?._id === id) setSelectedMember(null);
            } catch (err) {
                alert(err.response?.data?.message || 'Delete operation failure');
            }
        }
    };

    const handleEditStart = (user) => {
        setEditingMember(user._id);
        setEditForm({ name: user.name, email: user.email, role: user.role });
    };

    const handleEditCancel = () => {
        setEditingMember(null);
    };

    const handleEditSave = async (id) => {
        setIsUpdating(true);
        try {
            await API.put(`/users/${id}`, editForm);
            await fetchUsers();
            setEditingMember(null);
            if (selectedMember?._id === id) setSelectedMember({ ...selectedMember, ...editForm });
        } catch (err) {
            alert('Identity update failed');
        } finally {
            setIsUpdating(false);
        }
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch =
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesRole = filterRole === 'All' || user.role === filterRole;

        return matchesSearch && matchesRole;
    });

    if (loading) return (
        <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
            <Loader className="w-10 h-10 animate-spin text-primary" />
            <p className="text-gray-400 font-black uppercase tracking-[0.2em] text-xs">Loading Users...</p>
        </div>
    );

    return (
        <div className="space-y-12">
            {/* Command Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 px-4">
                <div className="space-y-4 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 bg-dark text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                        <Users className="w-3 h-3 text-luxury-gold" /> User Management
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black tracking-tighter italic uppercase">USER <span className="text-primary-light not-italic">MANAGEMENT.</span></h1>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search by Name or Email..."
                            className="pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl text-xs font-bold w-full sm:w-64 shadow-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <select
                            className="appearance-none pl-12 pr-10 py-4 bg-white border border-gray-100 rounded-2xl text-xs font-bold shadow-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none cursor-pointer"
                            value={filterRole}
                            onChange={(e) => setFilterRole(e.target.value)}
                        >
                            <option value="All">All Roles</option>
                            <option value="admin">Admin</option>
                            <option value="user">User</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Member Table */}
            <div className="glass overflow-hidden rounded-[2rem] sm:rounded-[3rem] border-gray-100 bg-white shadow-2xl mx-2 sm:mx-4">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-gray-100">
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">User Name</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Email</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Role</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Joined Date</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredUsers.map((user) => (
                                <tr key={user._id} className="group hover:bg-slate-50/30 transition-colors">
                                    <td className="px-8 py-6">
                                        {editingMember === user._id ? (
                                            <input
                                                type="text"
                                                value={editForm.name}
                                                onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                                                className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold w-full outline-none focus:ring-2 focus:ring-primary/20"
                                            />
                                        ) : (
                                            <div className="flex items-center gap-4">
                                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm shadow-inner transition-colors ${user.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-gray-400'
                                                    }`}>
                                                    {user.name?.charAt(0)}
                                                </div>
                                                <p className="text-sm font-bold text-dark leading-tight">{user.name}</p>
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-8 py-6">
                                        {editingMember === user._id ? (
                                            <input
                                                type="email"
                                                value={editForm.email}
                                                onChange={e => setEditForm({ ...editForm, email: e.target.value })}
                                                className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold w-full outline-none focus:ring-2 focus:ring-primary/20"
                                            />
                                        ) : (
                                            <p className="text-xs text-gray-500 font-medium tracking-tight">{user.email}</p>
                                        )}
                                    </td>
                                    <td className="px-8 py-6">
                                        {editingMember === user._id ? (
                                            <select
                                                value={editForm.role}
                                                onChange={e => setEditForm({ ...editForm, role: e.target.value })}
                                                className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold w-full outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                                            >
                                                <option value="user">User</option>
                                                <option value="admin">Admin</option>
                                            </select>
                                        ) : (
                                            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-widest ${user.role === 'admin' ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-slate-50 text-gray-500 border-gray-100'
                                                }`}>
                                                {user.role === 'admin' ? <Shield className="w-2.5 h-2.5" /> : <Users className="w-2.5 h-2.5" />}
                                                {user.role}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2.5">
                                            <Calendar className="w-3.5 h-3.5 text-gray-300" />
                                            <span className="text-xs font-bold text-gray-600">{new Date(user.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex justify-end gap-2">
                                            {editingMember === user._id ? (
                                                <>
                                                    <button
                                                        onClick={() => handleEditSave(user._id)}
                                                        disabled={isUpdating}
                                                        className="p-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all shadow-md active:scale-95"
                                                    >
                                                        {isUpdating ? <Loader className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                                                    </button>
                                                    <button
                                                        onClick={handleEditCancel}
                                                        className="p-3 bg-slate-100 text-gray-500 rounded-xl hover:bg-slate-200 transition-all"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button
                                                        onClick={() => handleEditStart(user)}
                                                        className="p-3 bg-white border border-gray-100 rounded-xl text-dark hover:bg-dark hover:text-white hover:border-dark transition-all shadow-sm"
                                                    >
                                                        <Edit3 className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => setSelectedMember(user)}
                                                        className="p-3 bg-white border border-gray-100 rounded-xl text-primary hover:bg-primary/5 transition-all shadow-sm"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </button>
                                                    {user.role !== 'admin' && (
                                                        <button
                                                            onClick={() => handleDelete(user._id)}
                                                            className="p-3 bg-white border border-gray-100 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredUsers.length === 0 && (
                    <div className="py-32 text-center space-y-6">
                        <Users className="w-16 h-16 text-gray-100 mx-auto" />
                        <p className="text-gray-300 font-black uppercase tracking-widest text-sm italic">No Users Found.</p>
                    </div>
                )}
            </div>

            {/* Same Aesthetic Details & Modal can remain but with renamed titles */}
            <AnimatePresence>
                {selectedMember && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedMember(null)}
                            className="absolute inset-0 bg-dark/60 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                            className="relative w-full max-w-4xl bg-white rounded-[2rem] sm:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row h-full max-h-[85vh] lg:max-h-[70vh]"
                        >
                            <div className="flex-grow p-8 sm:p-12 overflow-y-auto">
                                <div className="flex justify-between items-start mb-10 sm:mb-12">
                                    <div className="space-y-1">
                                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">User Details</span>
                                        <h2 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase italic">{selectedMember.name}</h2>
                                    </div>
                                    <button onClick={() => setSelectedMember(null)} className="p-3 sm:p-4 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors">
                                        <XCircle className="w-6 h-6 text-gray-400" />
                                    </button>
                                </div>
                                <div className="space-y-8">
                                    <div className="grid grid-cols-2 gap-12">
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">User Profile</p>
                                            <p className="text-sm font-bold text-dark">{selectedMember.email}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Joined Date</p>
                                            <p className="text-sm font-bold text-dark">{new Date(selectedMember.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full md:w-[320px] bg-dark p-12 text-white">
                                <h3 className="text-luxury-gold font-black uppercase tracking-widest text-[10px] mb-8">User Role</h3>
                                <div className="bg-white/5 p-8 rounded-3xl border border-white/5 space-y-4">
                                    <Shield className={`w-10 h-10 ${selectedMember.role === 'admin' ? 'text-primary' : 'text-gray-500'}`} />
                                    <p className="text-sm font-black uppercase tracking-widest">{selectedMember.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Add missing Eye icon
const Eye = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

export default AdminUsers;
