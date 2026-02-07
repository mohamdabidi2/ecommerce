import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Cookie, Info, ShieldCheck, ChevronRight,
    Settings, Eye, Database, Lock,
    ArrowRight, Printer, Download, Clock,
    Layout, CheckCircle2
} from 'lucide-react';
import API from '../api';

const Cookies = () => {
    const [pageContent, setPageContent] = useState(null);
    const [activeSection, setActiveSection] = useState('what-are-cookies');

    useEffect(() => {
        const fetchCookiesContent = async () => {
            try {
                const { data } = await API.get('/pages/cookies');
                setPageContent(data.data.content);
            } catch (err) {
                console.log("Using default cookies content");
            }
        };
        fetchCookiesContent();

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
        { id: 'what-are-cookies', label: '1. What are Cookies?', icon: Cookie },
        { id: 'how-we-use', label: '2. How we use them', icon: Eye },
        { id: 'types', label: '3. Cookie Categories', icon: Database },
        { id: 'third-party', label: '4. Third-Party Tech', icon: Layout },
        { id: 'managing', label: '5. Managing Cookies', icon: Settings },
        { id: 'policy-updates', label: '6. Policy Updates', icon: Clock },
    ];

    return (
        <div className="printable-page">
            <div className="min-h-screen bg-[#fcfcfc] pb-32">
                {/* Minimalist Hero */}
                <header className="relative py-24 bg-dark overflow-hidden print:bg-white print:py-10">
                    <div className="absolute inset-0 print:hidden">
                        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
                        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]"></div>
                    </div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl space-y-6">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-[0.3em] print:text-gray-400 print:border-gray-200"
                            >
                                <ShieldCheck className="w-3 h-3 text-green-500" /> Privacy & Tracking Compliance
                            </motion.div>
                            <h1 className="text-5xl lg:text-7xl font-black text-white italic uppercase tracking-tighter print:text-dark print:not-italic">
                                Cookie <span className="text-primary not-italic print:text-primary">Policy.</span>
                            </h1>
                            <p className="text-gray-400 text-lg font-light max-w-2xl leading-relaxed print:text-gray-600">
                                This policy explains how GEOXShop uses cookies and similar technologies to recognize you when you visit our website.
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
                            <section id="what-are-cookies" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Cookie className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">1. What are Cookies?</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
                                    </p>
                                    <p className="text-gray-600 leading-relaxed font-light text-lg mt-6">
                                        Cookies set by the website owner are called "first-party cookies." Cookies set by parties other than the website owner are called "third-party cookies."
                                    </p>
                                </div>
                            </section>

                            <section id="how-we-use" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Eye className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">2. How we use them</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl space-y-6">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        We use first-party and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our Site to operate, and we refer to these as "essential" or "strictly necessary" cookies.
                                    </p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {[
                                            { title: "Personalization", text: "Remembering your preferences and settings." },
                                            { title: "Security", text: "Enabling and supporting our security features." },
                                            { title: "Analytics", text: "Understanding how visitors use our website." },
                                            { title: "Advertising", text: "Making our marketing more relevant to you." }
                                        ].map((item, i) => (
                                            <div key={i} className="p-6 rounded-2xl bg-white/50 border border-gray-100 flex gap-4">
                                                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0">
                                                    <CheckCircle2 className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-dark text-sm mb-1">{item.title}</h4>
                                                    <p className="text-xs text-gray-500 font-medium">{item.text}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            <section id="types" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Database className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">3. Cookie Categories</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl space-y-8">
                                    <div className="space-y-4">
                                        <h4 className="text-lg font-black text-dark flex items-center gap-2">
                                            <Lock className="w-5 h-5 text-primary" /> Strictly Necessary Cookies
                                        </h4>
                                        <p className="text-gray-600 leading-relaxed font-light">
                                            These cookies are essential to provide you with services available through our Site and to use some of its features, such as access to secure areas.
                                        </p>
                                    </div>
                                    <div className="space-y-4">
                                        <h4 className="text-lg font-black text-dark flex items-center gap-2">
                                            <Layout className="w-5 h-5 text-primary" /> Performance & Functionality
                                        </h4>
                                        <p className="text-gray-600 leading-relaxed font-light">
                                            These cookies are used to enhance the performance and functionality of our Site but are non-essential to their use.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            <section id="third-party" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Layout className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">4. Third-Party Technologies</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        In addition to cookies, we may use other, similar technologies, like web beacons (sometimes called "tracking pixels" or "clear gifs"). These are tiny graphics files that contain a unique identifier that enable us to recognize when someone has visited our Site.
                                    </p>
                                </div>
                            </section>

                            <section id="managing" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Settings className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">5. Managing Cookies</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in the Cookie Consent Manager.
                                    </p>
                                    <div className="mt-8 flex flex-wrap gap-4 print:hidden">
                                        <button className="btn-primary h-14 px-8 rounded-2xl text-xs font-black uppercase tracking-widest">
                                            Manage Preferences
                                        </button>
                                        <button className="btn-secondary h-14 px-8 rounded-2xl text-xs font-black uppercase tracking-widest">
                                            Reject Non-Essential
                                        </button>
                                    </div>
                                </div>
                            </section>

                            <section id="policy-updates" className="scroll-mt-32 space-y-10 print:space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-black text-dark uppercase tracking-tight italic">6. Policy Updates</h2>
                                </div>
                                <div className="glass p-10 rounded-[3rem] border-white/60 bg-white/40 backdrop-blur-xl">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed.
                                    </p>
                                </div>
                            </section>

                            {/* CTA Section */}
                            <div className="mt-20 p-12 bg-dark rounded-[4rem] text-center space-y-8 relative overflow-hidden print:hidden">
                                <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
                                <div className="relative z-10">
                                    <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter">Need more information?</h4>
                                    <p className="text-gray-400 font-light mt-4 mb-8">Our privacy team is available to explain our data collection methods.</p>
                                    <a href="/contact" className="btn-primary h-16 px-12 rounded-2xl text-sm font-black inline-flex items-center gap-2 group">
                                        Speak to Data Protection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

export default Cookies;
