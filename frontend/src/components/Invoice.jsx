import React from 'react';
import { Mail, Phone, MapPin, Globe, ShoppingBag } from 'lucide-react';
import { getImageUrl } from '../utils/imageUrl';

const Invoice = ({ order, componentRef }) => {
    if (!order) return null;

    const today = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div ref={componentRef} id="printable-invoice" className="bg-white p-12 max-w-[800px] mx-auto shadow-2xl print:shadow-none print:p-0 print:max-w-none print:w-full font-sans text-slate-800 invoice-paper">
            {/* Header / Brand Section */}
            <div className="flex justify-between items-start border-b-2 border-slate-100 pb-10 mb-10 avoid-break">
                <div className="space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="bg-dark text-white p-3 rounded-2xl shadow-lg">
                            <ShoppingBag className="w-8 h-8 text-luxury-gold" />
                        </div>
                        <div className="space-y-0.5">
                            <h2 className="text-3xl font-black tracking-tighter uppercase italic leading-none">
                                GEOX<span className="text-luxury-gold not-italic">SHOP.</span>
                            </h2>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Premium Lifestyle</p>
                        </div>
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest space-y-2">
                        <p className="flex items-center gap-2"><MapPin className="w-3 h-3 text-luxury-gold" /> Electronic City, Bangalore</p>
                        <p className="flex items-center gap-2"><Globe className="w-3 h-3 text-luxury-gold" /> www.geoxshop.com</p>
                        <p className="flex items-center gap-2"><Mail className="w-3 h-3 text-luxury-gold" /> support@geoxshop.com</p>
                    </div>
                </div>

                <div className="text-right space-y-4">
                    <div className="space-y-1">
                        <h1 className="text-6xl font-black tracking-tighter text-slate-100 uppercase leading-none">Facture</h1>
                        <div className="flex flex-col items-end gap-1">
                            <p className="text-sm font-black text-dark uppercase tracking-tighter">Order #{order._id.slice(-8).toUpperCase()}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{today}</p>
                        </div>
                    </div>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-[9px] font-black uppercase tracking-widest text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                        Payment {order.paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Processed'}
                    </div>
                </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-20 mb-12 avoid-break">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Shipping Details</h3>
                        <div className="h-0.5 w-12 bg-luxury-gold/30"></div>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xl font-black text-dark uppercase tracking-tighter">{order.shippingAddress.fullName}</p>
                        <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-[250px]">{order.shippingAddress.address}</p>
                        <p className="text-sm text-slate-500 font-medium">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                        <div className="flex items-center gap-2 mt-4 text-sm font-bold text-slate-400">
                            <Phone className="w-4 h-4 text-luxury-gold" /> {order.shippingAddress.phone}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Summary</h3>
                        <div className="h-0.5 w-12 bg-luxury-gold/30"></div>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center py-2 border-b border-slate-50">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order Status</span>
                            <span className="text-[10px] font-black text-luxury-gold uppercase tracking-[0.2em] bg-luxury-gold/5 px-3 py-1 rounded-full">{order.status}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-slate-50">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment</span>
                            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{order.paymentMethod}</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Currency</span>
                            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">TND</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Items Table */}
            <div className="mb-12">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b-2 border-dark text-left">
                            <th className="py-6 text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Item Details</th>
                            <th className="py-6 text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] text-center">Qty</th>
                            <th className="py-6 text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] text-right">Price</th>
                            <th className="py-6 text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {order.orderItems.map((item, idx) => (
                            <tr key={idx} className="group avoid-break">
                                <td className="py-8">
                                    <div className="flex items-center gap-5">
                                        <div className="w-16 h-16 bg-slate-50 rounded-2xl p-1.5 border border-slate-100 overflow-hidden print:hidden shadow-sm">
                                            <img src={getImageUrl(item.image)} alt="" className="w-full h-full object-cover rounded-xl" />
                                        </div>
                                        <div>
                                            <p className="font-black text-dark uppercase text-sm tracking-tighter leading-none mb-1">{item.name}</p>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[9px] text-luxury-gold font-black uppercase tracking-[0.2em]">Verified Authentic</span>
                                                <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                                                <span className="text-[9px] text-slate-300 font-bold uppercase tracking-widest">SKU-{item._id?.slice(-6).toUpperCase() || 'PROD'}</span>
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-8 text-center font-black text-slate-600 text-sm">{item.quantity || item.qty}</td>
                                <td className="py-8 text-right font-bold text-slate-500 text-sm whitespace-nowrap">{Number(item.price).toFixed(2)} TND</td>
                                <td className="py-8 text-right font-black text-dark text-sm whitespace-nowrap">{(Number(item.price) * (Number(item.quantity || item.qty))).toFixed(2)} TND</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Calculations Footer */}
            <div className="flex justify-end pt-8 avoid-break">
                <div className="w-72 p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 space-y-6">
                    <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subtotal</span>
                            <span className="text-sm font-black text-slate-600">{(Number(order.totalPrice || 0) - 7).toFixed(2)} TND</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Shipping</span>
                            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">7.00 TND</span>
                        </div>
                    </div>
                    <div className="pt-6 border-t border-slate-200 flex justify-between items-baseline">
                        <span className="text-[10px] font-black text-dark uppercase tracking-[0.3em]">Total</span>
                        <div className="text-right">
                            <p className="text-4xl font-black text-primary tracking-tighter leading-none">{(Number(order.totalPrice) || 0).toFixed(2)}</p>
                            <p className="text-[10px] font-black text-primary uppercase tracking-widest mt-1">TND</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Signature */}
            <div className="mt-24 text-center space-y-8 pt-12 border-t border-dashed border-slate-200 avoid-break">
                <div className="space-y-2">
                    <p className="text-sm font-black italic text-dark uppercase tracking-tighter">"Luxury is in each detail."</p>
                    <p className="text-[10px] text-slate-400 font-medium">Thank you for choosing GEOXSHOP for your premium wardrobe.</p>
                </div>

                <div className="flex justify-center items-center gap-16">
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-0.5 bg-slate-100 mb-2"></div>
                        <div className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em]">AUTHENTICITY</div>
                    </div>
                    <div className="w-10 h-10 border-2 border-slate-100 rounded-full flex items-center justify-center">
                        <ShoppingBag className="w-4 h-4 text-slate-100" />
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-0.5 bg-slate-100 mb-2"></div>
                        <div className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em]">SATISFACTION</div>
                    </div>
                </div>

                <div className="pt-8">
                    <p className="text-[8px] text-slate-300 font-bold uppercase tracking-[0.3em]">GeoxShop Official Document • Digitally Generated • Page 1 of 1</p>
                </div>
            </div>
        </div>
    );
};

export default Invoice;
