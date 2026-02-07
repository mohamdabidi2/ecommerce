import React, { useEffect, useState } from 'react';
import {
    Package, Clock, ShoppingBag, ArrowRight,
    ChevronDown, ChevronUp, MapPin, Phone,
    CreditCard, Receipt, CheckCircle2, Truck,
    Box, Search, Filter, Calendar, ExternalLink,
    AlertCircle, Undo2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import API from '../api';
import { getImageUrl } from '../utils/imageUrl';

const UserOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrderId, setExpandedOrderId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const getStatusStep = (status) => {
        switch (status) {
            case 'Pending': return 1;
            case 'Confirmed': return 2;
            case 'Delivered': return 3;
            case 'Canceled': return 0;
            default: return 1;
        }
    };

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await API.get('/orders/myorders');
                setOrders(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const filteredOrders = orders.filter(order =>
        order._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.orderItems.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="space-y-12 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 bg-dark px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-white">
                        <Box className="w-3 h-3 text-primary" /> Order Management
                    </div>
                    <h1 className="text-6xl font-black tracking-tighter uppercase leading-none">
                        YOUR <span className="text-primary border-b-8 border-primary/20 pb-2">COMMANDS.</span>
                    </h1>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Review status, track delivery, or view invoices.</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                    <div className="relative w-full sm:w-80 group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Find an order or item..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-14 pl-12 pr-6 bg-white border border-gray-100 rounded-3xl text-sm font-bold focus:border-primary focus:shadow-xl focus:shadow-primary/5 outline-none transition-all"
                        />
                    </div>
                </div>
            </div>

            {/* Orders Feed */}
            <div className="space-y-8">
                {loading ? (
                    <div className="py-32 flex flex-col items-center justify-center space-y-4 glass rounded-[4rem]">
                        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-gray-400 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Syncing Shipments...</p>
                    </div>
                ) : filteredOrders.length === 0 ? (
                    <div className="py-32 glass rounded-[4rem] text-center space-y-8 bg-slate-50/50">
                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto shadow-xl border border-gray-100">
                            <ShoppingBag className="w-10 h-10 text-gray-200" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-3xl font-black italic tracking-tighter uppercase text-dark">No orders found</h3>
                            <p className="text-gray-400 font-medium max-w-xs mx-auto">Try searching for a different keyword or explore our latest collections.</p>
                        </div>
                        <Link to="/products" className="inline-flex h-16 px-12 bg-dark text-white rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-all shadow-2xl shadow-dark/10 items-center gap-3 group">
                            Start Shopping <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                ) : (
                    filteredOrders.map((order, i) => (
                        <motion.div
                            key={order._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className={`glass rounded-[3.5rem] bg-white border border-gray-100 transition-all duration-500 relative overflow-hidden group/order ${expandedOrderId === order._id ? 'shadow-2xl ring-1 ring-primary/20' : 'hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/10'
                                }`}
                        >
                            {/* Order Header Summary */}
                            <div className="p-8 md:p-12 flex flex-col xl:flex-row xl:items-center justify-between gap-10">
                                <div className="flex flex-col md:flex-row items-center gap-10">
                                    <div className="relative group/avatar">
                                        <div className="w-24 h-24 bg-dark rounded-[2.2rem] p-1 shadow-2xl rotate-3 group-hover/order:rotate-0 transition-transform duration-700">
                                            <div className="w-full h-full bg-white rounded-[2rem] flex items-center justify-center border border-gray-100 overflow-hidden relative">
                                                <img src={getImageUrl(order.orderItems[0].image)} className="w-full h-full object-cover group-hover/order:scale-110 transition-transform duration-700" alt="" />
                                                <div className="absolute inset-0 bg-dark/20 opacity-0 group-hover/order:opacity-100 transition-opacity"></div>
                                            </div>
                                        </div>
                                        {order.orderItems.length > 1 && (
                                            <div className="absolute -top-3 -right-3 w-10 h-10 bg-primary text-white rounded-2xl flex items-center justify-center font-black text-xs shadow-xl border-4 border-white">
                                                +{order.orderItems.length - 1}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-4 text-center md:text-left">
                                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                                            <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${order.status === 'Delivered' ? 'bg-green-50 text-green-600 border-green-100' :
                                                order.status === 'Canceled' ? 'bg-red-50 text-red-600 border-red-100' :
                                                    'bg-orange-50 text-orange-600 border-orange-100'
                                                }`}>
                                                {order.status}
                                            </div>
                                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest leading-none">ID: #{order._id.slice(-8).toUpperCase()}</span>
                                        </div>
                                        <div>
                                            <h3 className="text-3xl font-black text-dark uppercase tracking-tighter italic leading-none truncate max-w-[300px]">
                                                {order.orderItems[0].name}
                                                {order.orderItems.length > 1 && <span className="text-gray-300 ml-2">& More</span>}
                                            </h3>
                                            <div className="flex items-center justify-center md:justify-start gap-4 mt-2 text-gray-400 font-bold text-xs uppercase tracking-widest">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-3.5 h-3.5" />
                                                    {new Date(order.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </div>
                                                <div className="w-1.5 h-1.5 rounded-full bg-gray-200"></div>
                                                <div className="flex items-center gap-2">
                                                    <CreditCard className="w-3.5 h-3.5" />
                                                    {order.paymentMethod}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-row xl:flex-col items-center xl:items-end justify-between xl:justify-center gap-6 p-8 bg-slate-50/50 rounded-[2.5rem] border border-gray-100 min-w-[280px]">
                                    <div className="text-right">
                                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.3em] mb-1">Settlement Total</p>
                                        <div className="flex items-end justify-end gap-1 font-black text-primary leading-none">
                                            <span className="text-4xl italic tracking-tighter">{order.totalPrice}</span>
                                            <span className="text-sm uppercase mb-1">TND</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Link
                                            to={`/profile/orders/${order._id}/invoice`}
                                            className="h-14 px-8 bg-white border border-gray-100 text-dark rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-dark hover:text-white transition-all flex items-center gap-2 shadow-sm"
                                        >
                                            <Receipt className="w-4 h-4" /> Invoice
                                        </Link>
                                        <button
                                            onClick={() => setExpandedOrderId(expandedOrderId === order._id ? null : order._id)}
                                            className={`h-14 w-14 rounded-2xl flex items-center justify-center transition-all shadow-xl ${expandedOrderId === order._id ? 'bg-primary text-white scale-95' : 'bg-dark text-white hover:bg-primary'
                                                }`}
                                        >
                                            {expandedOrderId === order._id ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Expanded Details Panel */}
                            <AnimatePresence>
                                {expandedOrderId === order._id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden bg-slate-50/30 border-t border-gray-100"
                                    >
                                        <div className="p-8 md:p-12 space-y-16">
                                            {/* Advanced Tracking Stepper */}
                                            <div className="relative max-w-4xl mx-auto px-10">
                                                <div className="absolute top-1/2 left-10 right-10 h-1 bg-gray-200 -translate-y-1/2 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${((getStatusStep(order.status) - 1) / 2) * 100}%` }}
                                                        transition={{ duration: 1.5, ease: "circOut" }}
                                                        className="h-full bg-gradient-to-r from-dark to-primary"
                                                    />
                                                </div>
                                                <div className="relative flex justify-between">
                                                    {[
                                                        { label: 'Pending Arrival', icon: Box, step: 1, color: 'primary' },
                                                        { label: 'Shipment Verified', icon: CheckCircle2, step: 2, color: 'blue-500' },
                                                        { label: 'Out for Delivery', icon: Truck, step: 3, color: 'emerald-500' }
                                                    ].map((s) => (
                                                        <div key={s.label} className="flex flex-col items-center gap-4 relative z-10">
                                                            <div className={`w-16 h-16 rounded-[1.8rem] flex items-center justify-center transition-all duration-700 shadow-xl ${getStatusStep(order.status) >= s.step
                                                                ? 'bg-dark text-white ring-8 ring-white'
                                                                : 'bg-white text-gray-200 border border-gray-100'
                                                                }`}>
                                                                <s.icon className={`w-7 h-7 ${getStatusStep(order.status) >= s.step ? 'text-primary' : ''}`} />
                                                            </div>
                                                            <div className="text-center space-y-1">
                                                                <p className={`text-[10px] font-black uppercase tracking-widest ${getStatusStep(order.status) >= s.step ? 'text-dark' : 'text-gray-300'}`}>{s.label}</p>
                                                                <p className="text-[8px] text-gray-400 font-bold uppercase tracking-tighter">
                                                                    {getStatusStep(order.status) >= s.step ? 'Step Complete' : 'Awaiting Processing'}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Details Grid */}
                                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                                                {/* Left Column: Command Summary */}
                                                <div className="lg:col-span-2 space-y-8">
                                                    <div className="flex items-center gap-3 mb-6">
                                                        <div className="w-8 h-8 rounded-lg bg-dark flex items-center justify-center text-white">
                                                            <ShoppingBag className="w-4 h-4" />
                                                        </div>
                                                        <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-dark italic">Manifest Details</h4>
                                                    </div>

                                                    <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl shadow-dark/5 overflow-hidden">
                                                        <table className="w-full text-left">
                                                            <thead>
                                                                <tr className="bg-slate-50/50 border-b border-gray-100">
                                                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Item Description</th>
                                                                    <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Qty</th>
                                                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Value</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody className="divide-y divide-gray-50">
                                                                {order.orderItems.map((item, idx) => (
                                                                    <tr key={idx} className="group hover:bg-slate-50 transition-colors">
                                                                        <td className="px-8 py-6">
                                                                            <div className="flex items-center gap-6">
                                                                                <div className="w-16 h-16 rounded-2xl bg-white p-1 border border-gray-100 flex items-center justify-center overflow-hidden shrink-0">
                                                                                    <img src={getImageUrl(item.image)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                                                                                </div>
                                                                                <div className="space-y-1">
                                                                                    <p className="font-black text-dark text-sm uppercase tracking-tight">{item.name}</p>
                                                                                    {item.variant && <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Variant: {item.variant}</p>}
                                                                                </div>
                                                                            </div>
                                                                        </td>
                                                                        <td className="py-6 text-center">
                                                                            <span className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mx-auto text-sm font-black text-dark tracking-tighter shadow-inner">
                                                                                {item.quantity}
                                                                            </span>
                                                                        </td>
                                                                        <td className="px-8 py-6 text-right">
                                                                            <p className="font-black text-dark italic text-lg tracking-tighter">{item.price} <span className="text-[10px] not-italic ml-1">TND</span></p>
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>

                                                {/* Right Column: Address & Actions */}
                                                <div className="space-y-8">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-lg bg-dark flex items-center justify-center text-white">
                                                            <MapPin className="w-4 h-4" />
                                                        </div>
                                                        <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-dark italic">Shipping Logistics</h4>
                                                    </div>

                                                    <div className="glass p-10 rounded-[3rem] bg-white border border-gray-100 shadow-xl space-y-6 relative overflow-hidden">
                                                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>

                                                        <div className="space-y-2">
                                                            <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Recipient</p>
                                                            <p className="font-black text-dark text-xl uppercase tracking-tighter underline decoration-primary/30 decoration-4 underline-offset-4">{order.shippingAddress.fullName}</p>
                                                        </div>

                                                        <div className="space-y-4 pt-4 border-t border-gray-50">
                                                            <div className="flex gap-4">
                                                                <Navigation className="w-5 h-5 text-gray-200 mt-1 shrink-0" />
                                                                <p className="text-gray-500 font-bold text-sm leading-relaxed italic">{order.shippingAddress.address}, {order.shippingAddress.city}</p>
                                                            </div>
                                                            <div className="flex gap-4">
                                                                <Phone className="w-5 h-5 text-gray-200 shrink-0" />
                                                                <p className="font-black text-dark text-sm tracking-widest">{order.shippingAddress.phone}</p>
                                                            </div>
                                                        </div>

                                                        <div className="pt-6">
                                                            <div className="bg-dark p-6 rounded-[2rem] text-white flex items-center justify-between group cursor-pointer hover:bg-primary transition-all shadow-xl">
                                                                <div className="space-y-1">
                                                                    <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40">Payment Status</p>
                                                                    <p className="font-black text-sm uppercase tracking-widest">{order.isPaid ? 'Settled' : 'DUE ON ARRIVAL'}</p>
                                                                </div>
                                                                <ExternalLink className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Quick Helper */}
                                                    <div className="p-8 rounded-[2.5rem] bg-orange-50/50 border border-orange-100 flex items-start gap-4">
                                                        <AlertCircle className="w-6 h-6 text-orange-400 shrink-0" />
                                                        <div className="space-y-1">
                                                            <h5 className="font-black text-orange-950 text-[10px] uppercase tracking-widest">Support Issue?</h5>
                                                            <p className="text-[10px] text-orange-600 font-medium leading-relaxed italic">Having trouble with this order? Contact our white-glove support team 24/7.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))
                )}
            </div>

            {/* Global Actions */}
            <div className="pt-12 flex flex-col items-center space-y-6">
                <div className="w-24 h-1 bg-gray-100 rounded-full"></div>
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="flex items-center gap-3 text-gray-400 font-black text-[10px] uppercase tracking-[0.4em] hover:text-primary transition-colors group"
                >
                    <Undo2 className="w-4 h-4 group-hover:-rotate-45 transition-transform" /> Back to Top
                </button>
            </div>
        </div>
    );
};

// Internal icon for navigation relative to shipping
const Navigation = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
);

export default UserOrders;
