import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    HelpCircle, Search, ChevronDown, ChevronUp,
    MessageSquare, MessageCircle, Phone, Mail, Package,
    RefreshCcw, User, CreditCard, ShieldCheck,
    ArrowRight, ExternalLink, Globe, Sparkles, Heart
} from 'lucide-react';
import API from '../api';

const Help = () => {
    const [pageContent, setPageContent] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [expandedFaq, setExpandedFaq] = useState(null);

    useEffect(() => {
        const fetchHelpContent = async () => {
            try {
                const { data } = await API.get('/pages/help');
                setPageContent(data.data.content);
            } catch (err) {
                console.log("Using default help content");
            }
        };
        fetchHelpContent();
    }, []);

    const categories = [
        { id: 'All', icon: HelpCircle, label: 'All Topics' },
        { id: 'Orders', icon: Package, label: 'Orders' },
        { id: 'Shipping', icon: Globe, label: 'Shipping' },
        { id: 'Returns', icon: RefreshCcw, label: 'Returns' },
        { id: 'Account', icon: User, label: 'Account' },
        { id: 'Payments', icon: CreditCard, label: 'Payments' },
    ];

    const faqs = [
        {
            category: 'Orders',
            question: "How do I track my order?",
            answer: "Once your order ships, you will receive an email with a tracking link. You can also view your order status in your Account dashboard under 'My Orders'."
        },
        {
            category: 'Orders',
            question: "Can I change or cancel my order?",
            answer: "Orders can be modified or cancelled within 2 hours of placement. After this window, our warehouse begins processing. Please contact support immediately for urgent changes."
        },
        {
            category: 'Shipping',
            question: "What are the shipping costs?",
            answer: "We offer a flat shipping rate of 7.00 DT for all orders across the country."
        },
        {
            category: 'Shipping',
            question: "How long does delivery take?",
            answer: "Standard delivery typically takes 2-4 business days. You will be notified of any delays due to holidays or high volume."
        },
        {
            category: 'Returns',
            question: "What is your return policy?",
            answer: "We accept returns within 14 days of delivery. Items must be in original condition with tags attached. Return shipping is free for damaged or incorrect items."
        },
        {
            category: 'Account',
            question: "I forgot my password. What should I do?",
            answer: "Click the 'Forgot Password' link on the login screen. We'll send you an email with instructions to reset it safely."
        },
        {
            category: 'Payments',
            question: "What payment methods do you accept?",
            answer: "We currently accept Cash on Delivery (COD). We are working on integrating online credit card payments soon."
        }
    ];

    const filteredFaqs = faqs.filter(faq => {
        const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen pb-20">
            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-br from-dark via-[#1a1a1a] to-primary/20 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-[0.4em]">
                            <Sparkles className="w-4 h-4 text-primary-light" />
                            Help Center
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black text-white italic uppercase tracking-tighter">
                            How can we <span className="text-primary not-italic">Help you.</span>
                        </h1>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light leading-relaxed">
                            Search our knowledge base or browse categories below to find answers to your questions.
                        </p>
                    </motion.div>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-2xl mx-auto relative group"
                    >
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search for articles, questions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-16 pl-16 pr-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 text-white focus:outline-none focus:ring-2 ring-primary/40 transition-all text-lg font-light"
                        />
                    </motion.div>
                </div>
            </section>

            <div className="container mx-auto px-6 -mt-10 lg:-mt-12 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar Categories */}
                    <div className="lg:col-span-1 space-y-4">
                        <div className="glass rounded-[2.5rem] p-6 sticky top-24">
                            <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-6 ml-2">Categories</h3>
                            <div className="space-y-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() => setActiveCategory(cat.id)}
                                        className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all font-bold text-sm ${activeCategory === cat.id
                                            ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                            : 'hover:bg-slate-50 text-gray-500 hover:text-dark'
                                            }`}
                                    >
                                        <cat.icon className="w-5 h-5 flex-shrink-0" />
                                        {cat.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Direct Contact Card */}
                        <div className="bg-dark rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full filter blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            <h4 className="text-xl font-black mb-4 flex items-center gap-2">
                                <MessageCircle className="w-5 h-5 text-primary-light" />
                                Still need help?
                            </h4>
                            <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
                                Our support team is available 24/7 to assist you with any inquiries.
                            </p>
                            <button
                                onClick={() => window.location.href = '/contact'}
                                className="w-full h-14 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-all text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 group"
                            >
                                Contact Support
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>

                    {/* FAQ Content */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="flex items-center justify-between px-4">
                            <h2 className="text-2xl font-black text-dark uppercase tracking-tighter">
                                {activeCategory === 'All' ? 'Frequently Asked Questions' : `${activeCategory} Questions`}
                            </h2>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{filteredFaqs.length} Result{filteredFaqs.length !== 1 ? 's' : ''}</p>
                        </div>

                        <div className="space-y-4">
                            <AnimatePresence mode='popLayout'>
                                {filteredFaqs.length > 0 ? (
                                    filteredFaqs.map((faq, index) => (
                                        <motion.div
                                            layout
                                            key={faq.question}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ delay: index * 0.05 }}
                                            className={`glass rounded-[2rem] overflow-hidden transition-all border ${expandedFaq === index ? 'border-primary/30 ring-1 ring-primary/10' : 'border-white/40 hover:border-primary/20'}`}
                                        >
                                            <button
                                                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                                                className="w-full flex items-center justify-between p-8 text-left group"
                                            >
                                                <div className="flex items-center gap-6">
                                                    <span className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all font-black text-xs">
                                                        Q
                                                    </span>
                                                    <h3 className="text-lg font-bold text-dark group-hover:text-primary transition-colors">{faq.question}</h3>
                                                </div>
                                                {expandedFaq === index ? <ChevronUp className="w-5 h-5 text-primary" /> : <ChevronDown className="w-5 h-5 text-gray-300" />}
                                            </button>

                                            <AnimatePresence>
                                                {expandedFaq === index && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="px-8 pb-8 pl-[5.5rem]">
                                                            <div className="h-px bg-gray-100 mb-6 w-full opacity-50"></div>
                                                            <p className="text-gray-500 leading-relaxed font-light">
                                                                {faq.answer}
                                                            </p>
                                                            <div className="mt-8 flex gap-4">
                                                                <button className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2 hover:underline">
                                                                    Was this helpful? <Heart className="w-3 h-3" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="py-24 glass rounded-[4rem] text-center space-y-6">
                                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                                            <Search className="w-8 h-8 text-gray-300" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black text-dark tracking-tighter uppercase italic">No Matches Found.</h3>
                                            <p className="text-gray-400 font-light mt-2">Try searching with different keywords or browse categories.</p>
                                        </div>
                                        <button
                                            onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                                            className="px-8 py-3 bg-dark text-white rounded-full text-xs font-black uppercase tracking-widest hover:bg-primary transition-all"
                                        >
                                            Reset Filters
                                        </button>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Links Section */}
            <section className="container mx-auto px-6 mt-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: ShieldCheck, title: "Shipping Policy", link: "/terms#shipping" },
                        { icon: RefreshCcw, title: "Return Center", link: "/terms#returns" },
                        { icon: Mail, title: "Email Support", link: "mailto:support@geox.com" },
                        { icon: Phone, title: "24/7 Hotline", link: "tel:+123456789" }
                    ].map((link, i) => (
                        <a
                            key={i}
                            href={link.link}
                            className="glass p-8 rounded-3xl flex items-center justify-between group hover:border-primary/30 transition-all hover:-translate-y-1"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary-light">
                                    <link.icon className="w-6 h-6" />
                                </div>
                                <span className="text-sm font-bold text-dark">{link.title}</span>
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                        </a>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Help;
