import React, { useState, useEffect } from 'react';
import {
    ShoppingBag,
    Eye,
    CheckCircle,
    Clock,
    Truck,
    XCircle,
    Search,
    Filter,
    ChevronRight,
    MoreHorizontal,
    Package,
    MapPin,
    CreditCard,
    User,
    Calendar,
    ArrowUpRight,
    Loader,
    Printer
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../../api';
import Invoice from '../../components/Invoice';
import { getImageUrl } from '../../utils/imageUrl';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isStatusUpdating, setIsStatusUpdating] = useState(false);
    const [showInvoice, setShowInvoice] = useState(false);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const { data } = await API.get('/orders');
            setOrders(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        setIsStatusUpdating(true);
        try {
            await API.put(`/orders/${id}/status`, { status });
            await fetchOrders();
            if (selectedOrder && selectedOrder._id === id) {
                const updatedOrder = orders.find(o => o._id === id);
                setSelectedOrder({ ...updatedOrder, status });
            }
            if (status === 'Confirmed') {
                setShowInvoice(true);
            }
        } catch (err) {
            alert('Status relay failure');
        } finally {
            setIsStatusUpdating(false);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Pending': return 'bg-orange-50 text-orange-600 border-orange-100';
            case 'Confirmed': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'Delivered': return 'bg-green-50 text-green-600 border-green-100';
            case 'Canceled': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-gray-50 text-gray-600 border-gray-100';
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch =
            order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.user?.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFilter = filterStatus === 'All' || order.status === filterStatus;

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-12">
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 px-4">
                <div className="space-y-4 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 bg-dark text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                        <Package className="w-3 h-3 text-luxury-gold" /> Order History
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black tracking-tighter italic uppercase">ORDER <span className="text-primary not-italic">MANAGEMENT.</span></h1>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search by ID or Name..."
                            className="pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl text-xs font-bold w-full sm:w-64 shadow-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <select
                            className="appearance-none pl-12 pr-10 py-4 bg-white border border-gray-100 rounded-2xl text-xs font-bold shadow-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none cursor-pointer"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Canceled">Canceled</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Table Section */}
            <div className="glass overflow-hidden rounded-[2rem] sm:rounded-[3rem] border-gray-100 bg-white shadow-2xl mx-2 sm:mx-4">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-gray-100">
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Order ID</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Customer</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Date</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Total Price</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Status</th>
                                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredOrders.map((order) => (
                                <tr key={order._id} className="group hover:bg-slate-50/30 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="space-y-1">
                                            <span className="text-xs font-black text-dark tracking-tighter uppercase whitespace-nowrap">#{order._id.slice(-8).toUpperCase()}</span>
                                            <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                                <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Order Active</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-gray-400 font-black text-xs">
                                                {order.user?.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-dark leading-tight">{order.user?.name || 'Anonymous Guest'}</p>
                                                <p className="text-[10px] text-gray-400 font-medium tracking-tight mt-0.5">{order.user?.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2.5">
                                            <Calendar className="w-3.5 h-3.5 text-gray-300" />
                                            <span className="text-xs font-bold text-gray-600">{new Date(order.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="text-sm font-black text-primary">{order.totalPrice.toLocaleString()} TND</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${getStatusStyles(order.status)}`}>
                                            <div className="w-1 h-1 rounded-full bg-current"></div>
                                            {order.status}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button
                                            onClick={() => setSelectedOrder(order)}
                                            className="p-3 bg-white border border-gray-100 rounded-xl text-dark hover:bg-dark hover:text-white hover:border-dark transition-all shadow-sm"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredOrders.length === 0 && (
                    <div className="py-32 text-center space-y-6">
                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                            <ShoppingBag className="w-10 h-10 text-gray-200" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-2xl font-black italic tracking-tighter uppercase text-gray-300">No Orders Found.</h3>
                            <p className="text-gray-400 font-medium">No orders match your current search parameters.</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Order Detail Modal */}
            <AnimatePresence>
                {selectedOrder && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedOrder(null)}
                            className="absolute inset-0 bg-dark/60 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                            className="relative w-full max-w-5xl bg-white rounded-[2rem] sm:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row h-full max-h-[90vh] lg:max-h-[85vh]"
                        >
                            {/* Modal Left: Items & Recap */}
                            <div className="flex-grow p-6 sm:p-12 overflow-y-auto custom-scrollbar">
                                <div className="flex justify-between items-start mb-10 sm:mb-12">
                                    <div className="space-y-1">
                                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Audit Request</span>
                                        <h2 className="text-2xl sm:text-4xl font-black tracking-tighter uppercase italic">Order #{selectedOrder._id.slice(-8).toUpperCase()}</h2>
                                    </div>
                                    <button onClick={() => setSelectedOrder(null)} className="p-3 sm:p-4 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors">
                                        <XCircle className="w-6 h-6 text-gray-400" />
                                    </button>
                                </div>

                                <div className="space-y-8">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-l-2 border-primary pl-4">Shipping Address</p>
                                            <div className="space-y-1">
                                                <p className="text-sm font-bold text-dark">{selectedOrder.shippingAddress.address}</p>
                                                <p className="text-xs text-gray-500 font-medium">
                                                    {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.postalCode}
                                                </p>
                                                <p className="text-xs text-gray-500 font-medium">{selectedOrder.shippingAddress.country}</p>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-l-2 border-luxury-gold pl-4">Customer Info</p>
                                            <div className="space-y-1">
                                                <p className="text-sm font-bold text-dark">{selectedOrder.user?.name}</p>
                                                <p className="text-xs text-gray-500 font-medium">{selectedOrder.user?.email}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-8 border-t border-gray-100">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Order Items</p>
                                        <div className="space-y-4">
                                            {selectedOrder.orderItems.map((item, i) => (
                                                <div key={i} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-gray-50">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-lg bg-white p-1 border border-gray-100 overflow-hidden">
                                                            <img src={getImageUrl(item.image)} alt="" className="w-full h-full object-cover rounded-md" />
                                                        </div>
                                                        <div>
                                                            <p className="text-xs font-black text-dark uppercase">{item.name}</p>
                                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">{(Number(item.quantity || item.qty) || 0)} units @ {(Number(item.price) || 0).toFixed(2)} TND</p>
                                                        </div>
                                                    </div>
                                                    <span className="text-xs font-black text-dark">{((Number(item.quantity || item.qty) || 0) * (Number(item.price) || 0)).toFixed(2)} TND</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Modal Right: Management Control */}
                            <div className="w-full lg:w-[350px] bg-dark p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full filter blur-[80px]"></div>

                                <div className="relative z-10 space-y-10">
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Amount</p>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-5xl font-black tracking-tighter">{(Number(selectedOrder.totalPrice) || 0).toFixed(2)} TND</span>
                                        </div>
                                    </div>

                                    <div className="space-y-6 pt-10 border-t border-white/10">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Order Status Update</p>
                                        <div className="grid grid-cols-1 gap-3">
                                            {['Pending', 'Confirmed', 'Delivered', 'Canceled'].map((status) => (
                                                <button
                                                    key={status}
                                                    disabled={isStatusUpdating}
                                                    onClick={() => updateStatus(selectedOrder._id, status)}
                                                    className={`
                                                        w-full py-4 px-6 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-between transition-all group
                                                        ${selectedOrder.status === status
                                                            ? 'bg-primary text-white shadow-lg shadow-primary/30 ring-2 ring-primary/50'
                                                            : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'}
                                                    `}
                                                >
                                                    {status}
                                                    {selectedOrder.status === status ? (
                                                        <CheckCircle className="w-3.5 h-3.5" />
                                                    ) : (
                                                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="relative z-10 pt-10 mt-auto border-t border-white/10 flex items-center justify-between">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest underline decoration-primary decoration-2">Payment</p>
                                        <p className="text-xs font-bold italic">{selectedOrder.paymentMethod || 'Cash on Delivery'}</p>
                                    </div>
                                    <CreditCard className="w-6 h-6 text-luxury-gold opacity-50" />
                                </div>
                                {(selectedOrder.status === 'Confirmed' || selectedOrder.status === 'Delivered') && (
                                    <button
                                        onClick={handlePrint}
                                        className="relative z-10 w-full mt-6 py-4 bg-luxury-gold text-dark rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-yellow-500 transition-all shadow-xl shadow-luxury-gold/20"
                                    >
                                        <Printer className="w-4 h-4" />
                                        Print Invoice
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Hidden Printable Invoice */}
            <div className="print-container">
                <div id="printable-invoice">
                    {selectedOrder && <Invoice order={selectedOrder} />}
                </div>
            </div>

            {/* Success Animation & Prompt Overlay */}
            <AnimatePresence>
                {showInvoice && selectedOrder && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-dark/90 backdrop-blur-xl"
                    >
                        <div className="max-w-md w-full text-center space-y-8">
                            <div className="w-24 h-24 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto text-luxury-gold animate-bounce">
                                <CheckCircle className="w-12 h-12" />
                            </div>
                            <div className="space-y-2">
                                <h2 className="text-4xl font-black text-white italic truncate uppercase">Order Confirmed!</h2>
                                <p className="text-gray-400 font-medium">The boutique facture has been successfully generated.</p>
                            </div>
                            <div className="flex flex-col gap-4">
                                <button
                                    onClick={() => { handlePrint(); setShowInvoice(false); }}
                                    className="w-full bg-luxury-gold text-dark py-5 rounded-[2rem] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3"
                                >
                                    <Printer className="w-5 h-5" /> Print Facture
                                </button>
                                <button
                                    onClick={() => setShowInvoice(false)}
                                    className="w-full bg-white/5 text-white/60 py-4 rounded-[2rem] font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
                                >
                                    Continue Management
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminOrders;
