import React, { useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    CheckCircle, Package, ArrowRight, ShoppingBag,
    Receipt, PartyPopper, Sparkles, Truck,
    CreditCard, MapPin, ExternalLink, Calendar
} from 'lucide-react';
import confetti from 'canvas-confetti';

const OrderSuccess = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        // High-end confetti celebration
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 relative overflow-hidden bg-slate-50/50">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-dark/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="max-w-4xl mx-auto space-y-10 relative z-10"
            >
                {/* Main Success Card */}
                <div className="glass p-10 md:p-20 rounded-[4rem] bg-white border border-gray-100 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] text-center relative overflow-hidden ring-1 ring-white/50">
                    <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-dark to-primary"></div>

                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                        className="w-32 h-32 bg-dark rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-2xl rotate-6 text-primary relative"
                    >
                        <CheckCircle className="w-16 h-16" />
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 bg-primary/20 rounded-[2.5rem]"
                        />
                    </motion.div>

                    <div className="space-y-6 max-w-2xl mx-auto">
                        <div className="space-y-2">
                            <h1 className="text-6xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">
                                SECURED. <span className="text-primary not-italic underline decoration-primary/20 decoration-8 underline-offset-8">ATELIER.</span>
                            </h1>
                            <p className="text-xl font-bold text-gray-400 uppercase tracking-widest mt-4">Transaction validated & processed successfully.</p>
                        </div>

                        <p className="text-gray-500 font-medium text-lg leading-relaxed max-w-lg mx-auto italic">
                            Your luxury acquisition is now being prepared by our white-glove logistics team. You will receive real-time updates as it moves through our verification protocol.
                        </p>
                    </div>

                    <div className="mt-12 flex flex-wrap justify-center gap-4">
                        <div className="bg-slate-50 border border-gray-100 px-8 py-4 rounded-2xl flex items-center gap-3">
                            <Package className="w-5 h-5 text-dark/40" />
                            <span className="text-xs font-black text-dark uppercase tracking-widest">Protocol ID: #{id?.slice(-8).toUpperCase()}</span>
                        </div>
                        <div className="bg-emerald-50 border border-emerald-100 px-8 py-4 rounded-2xl flex items-center gap-3">
                            <Truck className="w-5 h-5 text-emerald-500" />
                            <span className="text-xs font-black text-emerald-600 uppercase tracking-widest leading-none">Global Ready</span>
                        </div>
                    </div>
                </div>

                {/* Next Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Action Card 1: View Order */}
                    <div className="glass p-10 rounded-[3.5rem] bg-white border border-gray-100 hover:shadow-2xl transition-all group cursor-pointer relative overflow-hidden" onClick={() => navigate(`/profile/orders/${id}/invoice`)}>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                        <div className="space-y-6 relative z-10">
                            <div className="w-14 h-14 bg-dark text-white rounded-2xl flex items-center justify-center group-hover:bg-primary transition-colors">
                                <Receipt className="w-7 h-7" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-black uppercase tracking-tighter italic">FINANCIAL SUMMARY</h3>
                                <p className="text-xs text-gray-400 font-medium leading-relaxed">Download your official VAT invoice and acquisition manifest.</p>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                                Access Manifest <ExternalLink className="w-3 h-3" />
                            </div>
                        </div>
                    </div>

                    {/* Action Card 2: Return to Hub */}
                    <div className="glass p-10 rounded-[3.5rem] bg-dark text-white shadow-2xl hover:shadow-primary/20 transition-all group cursor-pointer relative overflow-hidden" onClick={() => navigate('/profile/orders')}>
                        <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
                        <div className="space-y-6 relative z-10">
                            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-primary transition-colors">
                                <ShoppingBag className="w-7 h-7 text-primary group-hover:text-white" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-black uppercase tracking-tighter italic">LOGISTICS HUB</h3>
                                <p className="text-xs text-white/50 font-medium leading-relaxed">Track your shipment's movement through our global network.</p>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-black text-white uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                                Enter Hub <ArrowRight className="w-4 h-4" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Message */}
                <div className="text-center pt-10">
                    <Link to="/products" className="inline-flex items-center gap-3 text-gray-400 font-black text-[10px] uppercase tracking-[0.4em] hover:text-primary transition-colors group">
                        Return to Atelier <Sparkles className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default OrderSuccess;
