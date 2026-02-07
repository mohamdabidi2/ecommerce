import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Minus, HelpCircle, ChevronRight,
    ShoppingBag, Truck, RotateCcw, ShieldCheck,
    MessageCircle, Printer, Download, Clock,
    Search, ArrowRight
} from 'lucide-react';
import API from '../api';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-100 last:border-0 group">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex justify-between items-center text-left"
            >
                <span className={`text-lg font-bold transition-all duration-300 ${isOpen ? 'text-primary translate-x-1' : 'text-dark group-hover:text-primary'}`}>
                    {question}
                </span>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-primary text-white rotate-180 shadow-lg shadow-primary/20' : 'bg-gray-50 text-gray-400 group-hover:bg-primary/10 group-hover:text-primary'}`}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="pb-8 text-gray-500 font-light leading-relaxed max-w-3xl">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const [pageContent, setPageContent] = useState(null);
    const [activeSection, setActiveSection] = useState('orders');

    useEffect(() => {
        const fetchFAQContent = async () => {
            try {
                const { data } = await API.get('/pages/faq');
                setPageContent(data.data.content);
            } catch (err) {
                console.log("Using default FAQ content");
            }
        };
        fetchFAQContent();

        // Intersection Observer for scroll tracking
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.5, rootMargin: "-10% 0px -70% 0px" }
        );

        const sections = document.querySelectorAll('section[id]');
        sections.forEach((section) => observer.observe(section));

        return () => sections.forEach((section) => observer.unobserve(section));
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 100;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    const handlePrint = () => {
        window.print();
    };

    const categories = [
        { id: 'orders', label: 'Order Support', icon: ShoppingBag },
        { id: 'shipping', label: 'Logistics & Shipping', icon: Truck },
        { id: 'returns', label: 'Returns & Refunds', icon: RotateCcw },
        { id: 'quality', label: 'Product Authenticity', icon: ShieldCheck },
    ];

    const faqs = {
        orders: [
            { question: "How can I track my status?", answer: "Once your order is dispatched, you will receive an email with a tracking number and a link to the carrier's website." },
            { question: "Can I cancel my order?", answer: "Orders can be canceled within the first 6 hours of placement. After this window, our logistics team begins preparation." }
        ],
        shipping: [
            { question: "What are the shipping costs?", answer: "Standard shipping is free for orders over $200. For other orders, costs are calculated at checkout based on weight and destination." },
            { question: "Do you ship internationally?", answer: "Yes, GEOXShop delivers to over 50 countries worldwide. International shipping times vary by region." }
        ],
        returns: [
            { question: "How do I return an item?", answer: "Initiate your return via the 'My Orders' section. We offer a 14-day return window for all items in original condition." },
            { question: "When will I get my refund?", answer: "Refunds are processed within 5-7 business days after our quality team inspects the returned item." }
        ],
        quality: [
            { question: "Are the products authentic?", answer: "Every product available on GEOXShop is sourced directly from licensed distributors and authenticated by our specialists." },
            { question: "Do products have a warranty?", answer: "All electronics and premium accessories come with a minimum 1-year manufacturer warranty." }
        ]
    };

    return (
        <div className="printable-page">
            <div className="min-h-screen bg-[#fcfcfc] pb-32">
                {/* Minimalist Hero */}
                <header className="relative py-24 bg-dark overflow-hidden print:bg-white print:py-10">
                    <div className="absolute inset-0 print:hidden">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(var(--primary-rgb),0.1)_0%,transparent_70%)]"></div>
                        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    </div>

                    <div className="container mx-auto px-6 relative z-10 text-center">
                        <div className="max-w-3xl mx-auto space-y-6">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-[10px] font-black uppercase tracking-[0.3em] print:text-gray-400 print:border-gray-200"
                            >
                                <HelpCircle className="w-4 h-4 text-primary" /> Customer Support Hub
                            </motion.div>
                            <h1 className="text-5xl lg:text-7xl font-black text-white italic uppercase tracking-tighter print:text-dark print:not-italic">
                                Common <span className="text-primary not-italic print:text-primary">Questions.</span>
                            </h1>
                            <p className="text-gray-400 text-lg font-light leading-relaxed print:text-gray-600">
                                Find crystal clear answers to everything regarding your GEOXShop experience, from logistics to product care.
                            </p>
                        </div>
                    </div>
                </header>

                <div className="container mx-auto px-6 mt-12">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                        {/* Sidebar Navigation */}
                        <aside className="lg:col-span-1 hidden lg:block print:hidden">
                            <div className="sticky top-32 glass rounded-3xl p-6 border border-gray-100">
                                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 pl-2">Categories</h3>
                                <nav className="space-y-1">
                                    {categories.map((cat) => (
                                        <button
                                            key={cat.id}
                                            onClick={() => scrollToSection(cat.id)}
                                            className={`w-full flex items-center justify-between px-4 py-4 rounded-xl transition-all font-bold text-sm ${activeSection === cat.id
                                                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                                    : 'text-gray-500 hover:bg-gray-50 hover:text-dark'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <cat.icon className="w-4 h-4" />
                                                {cat.label}
                                            </div>
                                            {activeSection === cat.id && <ChevronRight className="w-4 h-4" />}
                                        </button>
                                    ))}
                                </nav>

                                <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
                                    <button
                                        onClick={handlePrint}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors group"
                                    >
                                        <Printer className="w-4 h-4 group-hover:scale-110 transition-transform" /> Print FAQ
                                    </button>
                                    <button
                                        onClick={handlePrint}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors group"
                                    >
                                        <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" /> Save as PDF
                                    </button>
                                </div>
                            </div>
                        </aside>

                        {/* Content Section */}
                        <div className="lg:col-span-3 space-y-20 print:col-span-4">
                            {categories.map((category) => (
                                <section id={category.id} key={category.id} className="scroll-mt-32 space-y-8">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                            <category.icon className="w-6 h-6" />
                                        </div>
                                        <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">{category.label}</h2>
                                    </div>
                                    <div className="glass p-8 md:p-12 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                        <div className="divide-y divide-gray-100">
                                            {faqs[category.id].map((item, i) => (
                                                <FAQItem key={i} question={item.question} answer={item.answer} />
                                            ))}
                                        </div>
                                    </div>
                                </section>
                            ))}

                            {/* Contact Support CTA */}
                            <div className="mt-20 p-12 bg-dark rounded-[4rem] text-center space-y-8 relative overflow-hidden print:hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
                                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px]"></div>
                                <div className="relative z-10 max-w-xl mx-auto">
                                    <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter">Need human assistance?</h4>
                                    <p className="text-gray-400 font-light mt-4 mb-8">If you didn't find the answer you were looking for, our lifestyle experts are available 24/7 via live chat or email.</p>
                                    <a href="/contact" className="btn-primary h-16 px-12 rounded-2xl text-sm font-black inline-flex items-center gap-2 group shadow-2xl shadow-primary/30">
                                        Message Support <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQ;
