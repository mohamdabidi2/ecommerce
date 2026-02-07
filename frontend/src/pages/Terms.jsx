import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Gavel, FileCheck, Info, ChevronRight,
    ShieldCheck, Scale, ScrollText, AlertCircle,
    ArrowRight, Printer, Download, Clock
} from 'lucide-react';
import API from '../api';

const Terms = () => {
    const [pageContent, setPageContent] = useState(null);
    const [activeSection, setActiveSection] = useState('acceptance');

    useEffect(() => {
        const fetchTermsContent = async () => {
            try {
                const { data } = await API.get('/pages/terms');
                setPageContent(data.data.content);
            } catch (err) {
                console.log("Using default terms content");
            }
        };
        fetchTermsContent();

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

    const sections = [
        { id: 'acceptance', label: '1. Acceptance', icon: FileCheck },
        { id: 'usage', label: '2. Site Usage', icon: ScrollText },
        { id: 'privacy', label: '3. Privacy Policy', icon: ShieldCheck },
        { id: 'products', label: '4. Products & Pricing', icon: Scale },
        { id: 'liability', label: '5. Liability', icon: AlertCircle },
        { id: 'governing', label: '6. Governing Law', icon: Gavel },
    ];

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="printable-page">
            <div className="min-h-screen bg-[#fcfcfc] pb-32">
                {/* Minimalist Hero */}
                <header className="relative py-24 bg-dark overflow-hidden print:bg-white print:py-10">
                    <div className="absolute inset-0 print:hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]"></div>
                    </div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl space-y-6">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-[0.3em] print:text-gray-400 print:border-gray-200"
                            >
                                <Clock className="w-3 h-3" /> Last Updated: January 15, 2026
                            </motion.div>
                            <h1 className="text-5xl lg:text-7xl font-black text-white italic uppercase tracking-tighter print:text-dark print:not-italic">
                                Terms of <span className="text-primary not-italic print:text-primary">Service.</span>
                            </h1>
                            <p className="text-gray-400 text-lg font-light max-w-2xl leading-relaxed print:text-gray-600">
                                These terms govern your use of GEOXShop's website and services. By accessing our platform, you agree to comply with these regulations.
                            </p>
                        </div>
                    </div>
                </header>

                <div className="container mx-auto px-6 mt-12">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                        {/* Sidebar Navigation */}
                        <aside className="lg:col-span-1 hidden lg:block print:hidden">
                            <div className="sticky top-32 glass rounded-3xl p-6 border border-gray-100">
                                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 pl-2">Navigation</h3>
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
                            <section id="acceptance" className="scroll-mt-32 space-y-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <FileCheck className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">1. Acceptance of Terms</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        By using or accessing GEOXShop (the "Site"), you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree with these terms, please refrain from using our services.
                                    </p>
                                    <p className="text-gray-600 leading-relaxed font-light text-lg mt-6">
                                        We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on the Site. Your continued use constitutes acceptance of the revised terms.
                                    </p>
                                </div>
                            </section>

                            <section id="usage" className="scroll-mt-32 space-y-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <ScrollText className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">2. Website Usage</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl space-y-6">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        You are granted a limited, non-exclusive license to access and use GEOXShop for personal, non-commercial purposes. This license does not include:
                                    </p>
                                    <ul className="space-y-4 px-6">
                                        {[
                                            "Resale or commercial use of the site or its contents.",
                                            "Collection and use of any product listings, descriptions, or prices.",
                                            "Derivative use of the site or its contents.",
                                            "Data mining, robots, or similar data extraction tools."
                                        ].map((item, i) => (
                                            <li key={i} className="flex gap-4 text-gray-500 font-light italic">
                                                <span className="text-primary font-black">—</span> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </section>

                            <section id="privacy" className="scroll-mt-32 space-y-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <ShieldCheck className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">3. Privacy Policy</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        Your privacy is critical to us. Our Privacy Policy explains how we collect, use, and protect your personal information. By using GEOXShop, you also agree to the practices described in our <a href="/privacy" className="text-primary font-bold hover:underline">Privacy Policy</a>.
                                    </p>
                                </div>
                            </section>

                            <section id="products" className="scroll-mt-32 space-y-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Scale className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">4. Products & Pricing</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl space-y-6">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        We strive for accuracy in product descriptions and pricing. However, errors may occur.
                                    </p>
                                    <div className="p-6 bg-red-50 border-l-4 border-red-500 rounded-2xl">
                                        <p className="text-sm text-red-800 font-medium">
                                            In the event of a pricing error, we reserve the right to cancel orders placed at the incorrect price, even if a confirmation has been sent.
                                        </p>
                                    </div>
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        Product colors may vary based on your monitor settings. We cannot guarantee that your display will accurately reflect the actual product color.
                                    </p>
                                </div>
                            </section>

                            <section id="liability" className="scroll-mt-32 space-y-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <AlertCircle className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">5. Limitation of Liability</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        GEOXShop provides its platform on an "as is" and "as available" basis. We make no representations or warranties of any kind, express or implied. To the full extent permissible by law, we disclaim all warranties.
                                    </p>
                                </div>
                            </section>

                            <section id="governing" className="scroll-mt-32 space-y-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Gavel className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">6. Governing Law</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        These terms shall be governed by and construed in accordance with the laws of Tunisia. Any disputes arising from these terms will be subject to the exclusive jurisdiction of the courts of Tunis.
                                    </p>
                                </div>
                            </section>

                            {/* CTA Section */}
                            <div className="mt-20 p-12 bg-dark rounded-[4rem] text-center space-y-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
                                <div className="relative z-10">
                                    <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter">Questions about these terms?</h4>
                                    <p className="text-gray-400 font-light mt-4 mb-8">Specialists are available 24/7 to clarify our legal protocols.</p>
                                    <a href="/contact" className="btn-primary h-16 px-12 rounded-2xl text-sm font-black inline-flex items-center gap-2 group">
                                        Contact Support <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

export default Terms;
