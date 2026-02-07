import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, FileText, Info, Scale,
    ChevronRight, ArrowRight, Printer,
    Download, Clock, Building2, Gavel,
    Copyright, AlertTriangle, Fingerprint
} from 'lucide-react';
import API from '../api';

const Legal = () => {
    const [pageContent, setPageContent] = useState(null);
    const [activeSection, setActiveSection] = useState('entity-info');

    useEffect(() => {
        const fetchLegalContent = async () => {
            try {
                const { data } = await API.get('/pages/legal');
                setPageContent(data.data.content);
            } catch (err) {
                console.log("Using default legal content");
            }
        };
        fetchLegalContent();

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
        { id: 'entity-info', label: '1. Company Identity', icon: Building2 },
        { id: 'registration', label: '2. Legal Registration', icon: Fingerprint },
        { id: 'intellectual-property', label: '3. Intellectual Property', icon: Copyright },
        { id: 'disclaimer', label: '4. Liability Disclaimer', icon: AlertTriangle },
        { id: 'governance', label: '5. Corporate Governance', icon: Gavel },
    ];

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
                                <Shield className="w-3 h-3 text-primary" /> Corporate Transparency Label
                            </motion.div>
                            <h1 className="text-5xl lg:text-7xl font-black text-white italic uppercase tracking-tighter print:text-dark print:not-italic">
                                Legal <span className="text-primary not-italic print:text-primary">Notice.</span>
                            </h1>
                            <p className="text-gray-400 text-lg font-light max-w-2xl leading-relaxed print:text-gray-600">
                                Official corporate disclosures, registration details, and legal compliance standards for GEOXShop Global Operations.
                            </p>
                        </div>
                    </div>
                </header>

                <div className="container mx-auto px-6 mt-12">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                        {/* Sidebar Navigation */}
                        <aside className="lg:col-span-1 hidden lg:block print:hidden">
                            <div className="sticky top-32 glass rounded-3xl p-6 border border-gray-100">
                                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 pl-2">Legal Index</h3>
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
                                        <Printer className="w-4 h-4 group-hover:scale-110 transition-transform" /> Print Notice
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
                            <section id="entity-info" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Building2 className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">1. Company Identity</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        GEOXShop is operated by <strong>GEOXSHOP Global Operations S.A.</strong>, a limited liability company registered in Tunisia. We are dedicated to providing premium digital commerce experiences through technological innovation and strict regulatory compliance.
                                    </p>
                                    <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8 print:bg-white print:border-gray-200">
                                        <div>
                                            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Headquarters</h4>
                                            <p className="text-sm text-dark font-bold leading-relaxed">
                                                Elite Digital Tower, Level 42<br />
                                                Avenue Mohamed V, Tunis 1001<br />
                                                Republic of Tunisia
                                            </p>
                                        </div>
                                        <div>
                                            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Official Contact</h4>
                                            <p className="text-sm text-dark font-bold leading-relaxed">
                                                legal@geoxshop.com<br />
                                                +216 71 000 000
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section id="registration" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Fingerprint className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">2. Legal Registration</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl space-y-6">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        Our company is officially registered and recognized by the relevant trade and commerce authorities of Tunisia.
                                    </p>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {[
                                            { label: "Commercial Register", value: "B0112345672024" },
                                            { label: "VAT Number", value: "TN 1234567/A" },
                                            { label: "Tax Identification", value: "8892001-X" }
                                        ].map((item, i) => (
                                            <div key={i} className="p-4 rounded-xl bg-white/50 border border-gray-100">
                                                <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">{item.label}</h4>
                                                <p className="text-xs text-dark font-black font-sans tracking-wider">{item.value}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            <section id="intellectual-property" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Copyright className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">3. Intellectual Property</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        All content published on this platform, including but not limited to brand logos, designs, custom code, graphics, and textual data, is the exclusive property of GEOXShop Global Operations S.A. unless otherwise stated.
                                    </p>
                                    <div className="mt-8 flex items-center gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10 print:bg-white print:border-gray-200">
                                        <Info className="w-4 h-4 text-primary" />
                                        <p className="text-xs text-primary font-bold">Any unauthorized reproduction or commercial use is strictly prohibited by international copyright laws.</p>
                                    </div>
                                </div>
                            </section>

                            <section id="disclaimer" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <AlertTriangle className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">4. Liability Disclaimer</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        While we strive for absolute accuracy in the content provided on this Site, GEOXShop cannot guarantee the completeness or timeliness of all information. We reserve the right to modify site content at any time without prior notice.
                                    </p>
                                </div>
                            </section>

                            <section id="governance" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Gavel className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">5. Corporate Governance</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        Our executive leadership is committed to the highest standards of ethics and integrity. We operate under a robust framework of internal controls designed to protect our customers and stakeholders.
                                    </p>
                                </div>
                            </section>

                            {/* CTA Section */}
                            <div className="mt-20 p-12 bg-dark rounded-[4rem] text-center space-y-8 relative overflow-hidden print:hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
                                <div className="relative z-10">
                                    <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter">Legal Inquiries?</h4>
                                    <p className="text-gray-400 font-light mt-4 mb-8">Formal legal requests should be directed to our compliance office via recorded mail.</p>
                                    <a href="/contact" className="btn-primary h-16 px-12 rounded-2xl text-sm font-black inline-flex items-center gap-2 group">
                                        Contact Compliance <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

export default Legal;
