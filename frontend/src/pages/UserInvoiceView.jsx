import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { ArrowLeft, Printer, Loader2, Download } from 'lucide-react';
import API from '../api';
import Invoice from '../components/Invoice';
import { motion } from 'framer-motion';

const UserInvoiceView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        contentRef: componentRef,
        documentTitle: `Facture_${id?.slice(-8).toUpperCase()}`,
    });

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const { data } = await API.get(`/orders/${id}`);
                setOrder(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [id]);

    if (loading) return (
        <div className="h-screen flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <p className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Retrieving Facture...</p>
        </div>
    );

    if (!order) return <div className="text-center py-20 font-bold">Order not found</div>;

    return (
        <div className="min-h-screen bg-slate-50/50 py-12 px-6">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Actions Header */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 glass p-6 rounded-[2rem] border-white/40">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-gray-400 hover:text-dark font-bold text-xs uppercase tracking-widest transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Orders
                    </button>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={handlePrint}
                            className="btn-primary h-12 px-8 rounded-xl text-xs font-black uppercase flex items-center gap-2 shadow-lg shadow-primary/20"
                        >
                            <Printer className="w-4 h-4" /> Print Facture
                        </button>
                    </div>
                </div>

                {/* Invoice Component */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="shadow-2xl rounded-[2.5rem] overflow-hidden bg-white"
                >
                    <Invoice order={order} componentRef={componentRef} />
                </motion.div>

                <div className="text-center">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.4em]">Official GeoxShop Transaction Record</p>
                </div>
            </div>
        </div>
    );
};

export default UserInvoiceView;
