import React, { useEffect, useState } from 'react';
import { LayoutDashboard, ShoppingCart, Package, Users, List, MessageSquare, TrendingUp, Sparkles, ShieldCheck, Globe, ArrowUpRight, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import API from '../../api';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showAlert, setShowAlert] = useState(false);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await API.get('/dashboard/stats');
                setStats(data);
                const pendingCount = data.ordersByStatus.find(s => s._id === 'Pending')?.count || 0;
                if (pendingCount > 0) setShowAlert(true);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="space-y-4 text-center">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-xs">Loading Dashboard...</p>
            </div>
        </div>
    );

    const cards = [
        { title: 'Revenue', value: `${(stats.totalRevenue || 0).toLocaleString()} TND`, icon: TrendingUp, color: 'bg-emerald-500/10', textColor: 'text-emerald-500', trend: '+12%' },
        { title: 'Orders', value: stats.totalOrders, icon: ShoppingCart, color: 'bg-primary/10', textColor: 'text-primary', trend: '+5%' },
        { title: 'Products', value: stats.totalProducts, icon: Package, color: 'bg-luxury-gold/10', textColor: 'text-luxury-gold', trend: 'Live' },
        { title: 'Users', value: stats.totalUsers, icon: Users, color: 'bg-secondary/10', textColor: 'text-secondary', trend: '+2%' },
    ];

    const pendingOrdersCount = stats.ordersByStatus.find(s => s._id === 'Pending')?.count || 0;

    return (
        <div className="space-y-12 pb-20">
            {/* Command Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 px-4">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-[0.3em] font-sans">
                        <Activity className="w-3 h-3" /> All systems running
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase leading-none">Store<br /><span className="text-gray-300">Overview.</span></h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="glass px-6 py-3 rounded-2xl flex items-center gap-3 border-gray-100/50">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(var(--primary),0.5)]"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Live View</span>
                    </div>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
                {cards.map((card, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border border-white/40 shadow-xl relative overflow-hidden group"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={`w-12 h-12 rounded-2xl ${card.color} flex items-center justify-center ${card.textColor} transition-transform group-hover:scale-110 duration-500`}>
                                <card.icon className="w-6 h-6" />
                            </div>
                            <span className={`text-[10px] font-black px-2 py-1 rounded-full ${card.color} ${card.textColor}`}>
                                {card.trend}
                            </span>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{card.title}</p>
                            <h3 className="text-3xl font-black text-dark tracking-tighter leading-none">{card.value}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Detailed Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 px-4">
                {/* Data Visualizers */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10 px-4">
                    {/* Sales Performance */}
                    <div className="glass p-6 sm:p-10 rounded-[2.5rem] sm:rounded-[3.5rem] shadow-2xl space-y-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full filter blur-[80px]"></div>
                        <div className="flex items-center justify-between relative z-10">
                            <div className="space-y-1">
                                <h3 className="text-xl font-black tracking-tighter uppercase flex items-center gap-3">
                                    <TrendingUp className="w-5 h-5 text-emerald-500" /> Sales
                                </h3>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Last 7 days</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                                    +12.5%
                                </div>
                            </div>
                        </div>

                        <div className="h-[300px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={stats.salesTrend || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis
                                        dataKey="_id"
                                        tickFormatter={(val) => val.split('-').slice(1).join('/')}
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 9, fontWeight: 900, fill: '#94a3b8' }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 9, fontWeight: 900, fill: '#94a3b8' }}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            borderRadius: '1.5rem',
                                            border: 'none',
                                            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                                            fontSize: '10px',
                                            fontWeight: 900,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.1em'
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="#6366f1"
                                        strokeWidth={4}
                                        fillOpacity={1}
                                        fill="url(#colorRev)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Order Distribution */}
                    <div className="glass p-6 sm:p-10 rounded-[2.5rem] sm:rounded-[3.5rem] shadow-2xl flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/5 rounded-full filter blur-[80px]"></div>
                        <div className="space-y-6 relative z-10">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <h3 className="text-xl font-black tracking-tighter uppercase flex items-center gap-3">
                                        <List className="w-5 h-5 text-primary" /> Order Status
                                    </h3>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Recent activity</p>
                                </div>
                            </div>

                            <div className="h-[200px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={stats.ordersByStatus}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="count"
                                            nameKey="_id"
                                        >
                                            {stats.ordersByStatus.map((entry, index) => (
                                                <Cell
                                                    key={`cell-${index}`}
                                                    fill={
                                                        entry._id === 'Pending' ? '#fb923c' : // orange-400
                                                            entry._id === 'Confirmed' ? '#60a5fa' : // blue-400
                                                                entry._id === 'Delivered' ? '#4ade80' : // green-400
                                                                    '#94a3b8' // gray-400
                                                    }
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{
                                                borderRadius: '1rem',
                                                border: 'none',
                                                boxShadow: '20px 25px -5px rgb(0 0 0 / 0.1)',
                                                fontSize: '10px',
                                                fontWeight: 900
                                            }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {stats.ordersByStatus.map((status) => (
                                    <div key={status._id} className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100/50">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{status._id}</p>
                                        <p className="text-xl font-black text-dark tracking-tighter">{status.count}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Operational Quick Links */}
                <div className="glass p-6 sm:p-10 rounded-[2.5rem] sm:rounded-[3.5rem] shadow-3xl relative overflow-hidden flex flex-col justify-center border border-white/40">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full filter blur-[100px]"></div>
                    <div className="relative z-10 space-y-8">
                        <div className="space-y-1 text-center md:text-left">
                            <h3 className="text-xl font-black tracking-tighter uppercase">Quick <span className="text-gray-300">Actions.</span></h3>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Manage your store</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'PRODUCTS', icon: Package, link: '/admin/products', color: 'text-luxury-gold' },
                                { label: 'ORDERS', icon: ShoppingCart, link: '/admin/orders', color: 'text-emerald-500' },
                                { label: 'CATEGORIES', icon: List, link: '/admin/categories', color: 'text-primary' },
                                { label: 'MESSAGES', icon: MessageSquare, link: '/admin/messages', color: 'text-secondary' },
                            ].map((action, idx) => (
                                <Link
                                    to={action.link}
                                    key={idx}
                                    className="bg-white/50 hover:bg-white p-6 rounded-[2rem] flex flex-col items-center gap-3 transition-all border border-gray-100/50 group shadow-sm hover:shadow-xl hover:-translate-y-1"
                                >
                                    <div className={`p-3 rounded-xl bg-gray-50 group-hover:bg-white ${action.color} transition-colors`}>
                                        <action.icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-black tracking-widest text-gray-400 uppercase group-hover:text-dark transition-colors">{action.label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* New Order Alert Overlay */}
            <AnimatePresence>
                {showAlert && pendingOrdersCount > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-dark/20 backdrop-blur-xl"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 30 }}
                            className="bg-white/90 glass border-white/60 rounded-[3rem] p-12 max-w-lg w-full text-center space-y-8 shadow-3xl"
                        >
                            <div className="w-20 h-20 bg-orange-100 rounded-[2rem] flex items-center justify-center text-orange-500 mx-auto animate-bounce border border-orange-200 shadow-lg shadow-orange-500/20">
                                <ShoppingCart className="w-8 h-8" />
                            </div>
                            <div className="space-y-2">
                                <h2 className="text-3xl font-black tracking-tighter uppercase leading-none">
                                    New <br /> <span className="text-orange-500">Orders.</span>
                                </h2>
                                <p className="text-gray-400 text-xs font-black uppercase tracking-widest">
                                    {pendingOrdersCount} orders need your attention
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 pt-4">
                                <Link
                                    to="/admin/orders"
                                    onClick={() => setShowAlert(false)}
                                    className="w-full btn-primary h-14 rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl shadow-primary/20"
                                >
                                    Access Log <ArrowUpRight className="w-4 h-4" />
                                </Link>
                                <button
                                    onClick={() => setShowAlert(false)}
                                    className="text-[10px] font-black text-gray-300 uppercase tracking-widest hover:text-dark transition-colors"
                                >
                                    Dismiss Alert
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminDashboard;
