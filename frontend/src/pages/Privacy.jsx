import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, Lock, Eye, FileText,
    ChevronRight, ArrowRight, Printer,
    Download, Clock, Database, UserCheck,
    Globe, BellRing, Trash2, Info
} from 'lucide-react';
import API from '../api';

const Privacy = () => {
    const [pageContent, setPageContent] = useState(null);
    const [activeSection, setActiveSection] = useState('data-collection');

    useEffect(() => {
        const fetchPrivacyContent = async () => {
            try {
                const { data } = await API.get('/pages/privacy');
                setPageContent(data.data.content);
            } catch (err) {
                console.log("Using default privacy content");
            }
        };
        fetchPrivacyContent();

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

    const sections = [
        { id: 'data-collection', label: '1. Data Collection', icon: Eye },
        { id: 'data-usage', label: '2. How we use it', icon: Database },
        { id: 'security', label: '3. Security Protocols', icon: Lock },
        { id: 'user-rights', label: '4. Your Digital Rights', icon: UserCheck },
        { id: 'international', label: '5. Data Transfers', icon: Globe },
        { id: 'retention', label: '6. Data Retention', icon: Trash2 },
    ];

    return (
        <div className="printable-page">
            <div className="min-h-screen bg-[#fcfcfc] pb-32">
                {/* Minimalist Hero */}
                <header className="relative py-24 bg-dark overflow-hidden print:bg-white print:py-10">
                    <div className="absolute inset-0 print:hidden">
                        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
                        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]"></div>
                    </div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl space-y-6">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-[0.3em] print:text-gray-400 print:border-gray-200"
                            >
                                <Shield className="w-3 h-3 text-primary" /> Data Protection Standard
                            </motion.div>
                            <h1 className="text-5xl lg:text-7xl font-black text-white italic uppercase tracking-tighter print:text-dark print:not-italic">
                                Privacy <span className="text-primary not-italic print:text-primary">Policy.</span>
                            </h1>
                            <p className="text-gray-400 text-lg font-light max-w-2xl leading-relaxed print:text-gray-600">
                                Your digital trust is our priority. This policy details how we secure, process, and respect your personal information at GEOXShop.
                            </p>
                        </div>
                    </div>
                </header>

                <div className="container mx-auto px-6 mt-12">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                        {/* Sidebar Navigation */}
                        <aside className="lg:col-span-1 hidden lg:block print:hidden">
                            <div className="sticky top-32 glass rounded-3xl p-6 border border-gray-100">
                                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 pl-2">Privacy Index</h3>
                                <nav className="space-y-1">
                                    {sections.map((section) => (
                                        <button
                                            key={section.id}
                                            onClick={() => scrollToSection(section.id)}
                                            className={`w-full flex items-center justify-between px-4 py-4 rounded-xl transition-all font-bold text-sm ${activeSection === section.id
                                                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                                    : 'text-gray-500 hover:bg-gray-50 hover:text-dark'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <section.icon className="w-4 h-4" />
                                                {section.label}
                                            </div>
                                            {activeSection === section.id && <ChevronRight className="w-4 h-4" />}
                                        </button>
                                    ))}
                                </nav>

                                <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
                                    <button
                                        onClick={handlePrint}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors group"
                                    >
                                        <Printer className="w-4 h-4 group-hover:scale-110 transition-transform" /> Print Policy
                                    </button>
                                    <button
                                        onClick={handlePrint}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors group"
                                    >
                                        <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" /> Download PDF
                                    </button>
                                </div>
                            </div>
                        </aside>

                        {/* Content Section */}
                        <div className="lg:col-span-3 space-y-16 print:col-span-4">
                            <section id="data-collection" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Eye className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">1. Data Collection</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        We collect only the essential information required to provide you with a premium shopping experience. This includes information you provide directly and data collected automatically through your interaction with our platform.
                                    </p>
                                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {[
                                            { title: "Direct Info", data: "Name, email, shipping address, and payment details." },
                                            { title: "Automated Data", data: "IP address, browser type, and interaction history." }
                                        ].map((item, i) => (
                                            <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-gray-100 print:bg-white print:border-gray-200">
                                                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{item.title}</h4>
                                                <p className="text-sm text-dark font-medium leading-relaxed">{item.data}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            <section id="data-usage" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Database className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">2. How we use it</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl space-y-6">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        Your data enables us to process orders efficiently and improve our services. Specifically, we use your information for:
                                    </p>
                                    <ul className="space-y-4 px-6">
                                        {[
                                            "Order processing and fulfillment logistics.",
                                            "Personalizing your luxury shopping experience.",
                                            "Customer support and communication protocols.",
                                            "Security monitoring and fraud prevention."
                                        ].map((item, i) => (
                                            <li key={i} className="flex gap-4 text-gray-500 font-light italic">
                                                <span className="text-primary font-black">—</span> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </section>

                            <section id="security" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Lock className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">3. Security Protocols</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        Your data is secured using modern AES-256 encryption standards. We never store raw credit card details; all financial transactions are processed through tier-1 secure payment gateways.
                                    </p>
                                    <div className="mt-8 flex items-center gap-4 p-6 bg-green-50 rounded-2xl border border-green-100 print:bg-white print:border-gray-200">
                                        <Shield className="w-8 h-8 text-green-600" />
                                        <div>
                                            <h4 className="text-sm font-black text-green-900 uppercase tracking-tighter">Full Encryption Active</h4>
                                            <p className="text-xs text-green-700 font-medium">All sessions are secured via industry-standard SSL/TLS protocols.</p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section id="user-rights" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <UserCheck className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">4. Your Digital Rights</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl space-y-8">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        You maintain full control over your personal data. Under global data protection regulations, you have the following rights:
                                    </p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {[
                                            { title: "Access", desc: "Request a copy of your personal data." },
                                            { title: "Correction", desc: "Correct any inaccurate information." },
                                            { title: "Deletion", desc: "Request deletion of your data." },
                                            { title: "Portability", desc: "Transfer data to another provider." }
                                        ].map((right, i) => (
                                            <div key={i} className="p-4 rounded-xl bg-white/50 border border-gray-100">
                                                <h4 className="text-sm font-black text-dark uppercase tracking-tighter mb-1">{right.title}</h4>
                                                <p className="text-xs text-gray-500 font-medium leading-relaxed">{right.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            <section id="international" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Globe className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">5. International Transfers</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        Your information may be transferred to, and processed in, countries other than the country in which you are resident. These countries may have data protection laws that are different to the laws of your country.
                                    </p>
                                </div>
                            </section>

                            <section id="retention" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Trash2 className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">6. Data Retention</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        We retain personal information we collect from you where we have an ongoing legitimate business need to do so (for example, to provide you with a service you have requested or to comply with applicable legal, tax or accounting requirements).
                                    </p>
                                </div>
                            </section>

                            {/* CTA Section */}
                            <div className="mt-20 p-12 bg-dark rounded-[4rem] text-center space-y-8 relative overflow-hidden print:hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
                                <div className="relative z-10">
                                    <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter">Exercise your rights?</h4>
                                    <p className="text-gray-400 font-light mt-4 mb-8">Direct your privacy-related requests or data deletion inquiries to our compliance specialists.</p>
                                    <a href="/contact" className="btn-primary h-16 px-12 rounded-2xl text-sm font-black inline-flex items-center gap-2 group">
                                        Contact Privacy Team <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

export default Privacy;
