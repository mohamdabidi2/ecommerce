import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight, Star, ShieldCheck, Zap, Globe, Sparkles,
    ShoppingBag, Eye, Shirt, Scissors, ChevronLeft,
    ChevronRight, CreditCard, RefreshCcw, Truck, TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../api';
import { getImageUrl } from '../utils/imageUrl';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [pageContent, setPageContent] = useState(null);
    const [activeHero, setActiveHero] = useState(0);

    const heroSlides = [
        {
            image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000",
            title: "ELEVATE YOUR STYLE.",
            subtitle: "WINTER COLLECTION 2024",
            description: "Experience the fusion of modern aesthetics and unparalleled comfort with our latest designer selection."
        },
        {
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000",
            title: "TIMELESS CLASSICS.",
            subtitle: "PREMIUM ESSENTIALS",
            description: "Discover curated pieces that define sophistication. Crafted for those who appreciate the finer details."
        }
    ];

    const categoryCards = [
        { title: "Men's Fashion", image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=800", link: "/products?category=Men" },
        { title: "Women's Collection", image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&q=80&w=800", link: "/products?category=Women" },
        { title: "Premium Accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800", link: "/products?category=Accessories" },
        { title: "Exclusive Deals", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800", link: "/products?on-sale=true" }
    ];

    useEffect(() => {
        const fetchHomeContent = async () => {
            try {
                const { data } = await API.get('/pages/home');
                setPageContent(data.data.content);
            } catch (err) {
                console.log("Using default home content");
            }
        };

        const fetchFeatured = async () => {
            try {
                const { data } = await API.get('/products?featured=true');
                setFeaturedProducts(data.products.slice(0, 8));
            } catch (err) {
                console.error(err);
            }
        };

        fetchHomeContent();
        fetchFeatured();
    }, []);

    return (
        <div className="min-h-screen bg-[#f8f9fa] pb-20">
            {/* Immersive Hero Section (Amazon Style but Modern) */}
            <section className="relative h-[85vh] lg:h-[90vh] overflow-hidden">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={activeHero}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1 }}
                        className="absolute inset-0"
                    >
                        <img
                            src={heroSlides[activeHero].image}
                            className="w-full h-full object-cover scale-105"
                            alt="Hero Background"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-transparent to-[#f8f9fa]"></div>
                    </motion.div>
                </AnimatePresence>

                <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center pt-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-3xl space-y-6"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.4em]">
                            <Sparkles className="w-4 h-4 text-luxury-gold" />
                            {heroSlides[activeHero].subtitle}
                        </div>
                        <h1 className="text-6xl lg:text-8xl font-black text-white leading-tight tracking-tighter uppercase italic">
                            {heroSlides[activeHero].title.split(' ').map((word, i) => (
                                <span key={i} className={i % 2 !== 0 ? "text-luxury-gold not-italic" : ""}>
                                    {word}{" "}
                                </span>
                            ))}
                        </h1>
                        <p className="text-xl text-white/80 font-light max-w-xl leading-relaxed">
                            {heroSlides[activeHero].description || pageContent?.hero?.description}
                        </p>
                        <div className="flex items-center gap-4 pt-4">
                            <Link to="/products" className="btn-primary h-16 px-10 rounded-2xl text-lg font-black group shadow-2xl shadow-primary/30">
                                <span>Shop the Collection</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Hero Controls */}
                <div className="absolute bottom-40 right-10 z-20 flex gap-4">
                    <button
                        onClick={() => setActiveHero(curr => (curr === 0 ? heroSlides.length - 1 : curr - 1))}
                        className="w-12 h-12 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all"
                    >
                        <ChevronLeft />
                    </button>
                    <button
                        onClick={() => setActiveHero(curr => (curr === heroSlides.length - 1 ? 0 : curr + 1))}
                        className="w-12 h-12 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all"
                    >
                        <ChevronRight />
                    </button>
                </div>
            </section>

            {/* Overlapping Feature Cards (The Amazon Look) */}
            <section className="container mx-auto px-6 -mt-32 relative z-30">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categoryCards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * i }}
                            className="glass rounded-[2rem] p-6 group hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-xl border-white/40"
                        >
                            <h3 className="text-xl font-black text-dark mb-4 uppercase tracking-tight">{card.title}</h3>
                            <div className="aspect-square rounded-2xl overflow-hidden mb-6">
                                <img src={card.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={card.title} />
                            </div>
                            <Link to={card.link} className="text-primary font-bold text-sm flex items-center gap-2 group/btn">
                                Shop Now <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Service Highlights */}
            <section className="py-20 container mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: Truck, title: "Swift Delivery", desc: "Flat rate 7.00 DT nation-wide" },
                        { icon: ShieldCheck, title: "Secure Checkout", desc: "Advanced protection for your data" },
                        { icon: RefreshCcw, title: "14-Day Returns", desc: "Hassle-free replacement policy" },
                        { icon: CreditCard, title: "COD Available", desc: "Pay only when you receive" }
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-5 p-4 rounded-3xl hover:bg-white transition-colors group">
                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                <item.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-black text-dark uppercase text-xs tracking-widest">{item.title}</h4>
                                <p className="text-sm text-gray-500 font-medium">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Trending Products Row */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6 space-y-12">
                    <div className="flex items-end justify-between">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-[0.4em]">
                                <TrendingUp className="w-4 h-4" /> Trending Now
                            </div>
                            <h2 className="text-4xl lg:text-6xl font-black italic tracking-tighter">DEALS OF THE <span className="text-luxury-gold not-italic">WEEK.</span></h2>
                        </div>
                        <Link to="/products" className="hidden lg:flex items-center gap-2 font-black uppercase text-xs tracking-widest border-b-2 border-primary pb-2 hover:text-primary transition-all">
                            View All <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.length > 0 ? (
                            featuredProducts.map((p, i) => (
                                <motion.div
                                    key={p._id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group"
                                >
                                    <Link to={`/product/${p._id}`} className="block space-y-4">
                                        <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden relative bg-slate-50">
                                            <img
                                                src={getImageUrl(p.images[0])}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                alt={p.name}
                                            />
                                            {p.discountPrice > 0 && (
                                                <div className="absolute top-6 left-6 bg-red-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                                                    -{Math.round((1 - p.discountPrice / p.price) * 100)}%
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <div className="glass p-4 rounded-full">
                                                    <ShoppingBag className="w-6 h-6 text-white" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="px-2 space-y-1">
                                            <h3 className="text-lg font-bold text-dark truncate group-hover:text-primary transition-colors">{p.name}</h3>
                                            <div className="flex items-center gap-3">
                                                <p className="text-xl font-black text-primary">{p.discountPrice || p.price} TND</p>
                                                {p.discountPrice > 0 && (
                                                    <p className="text-sm font-bold text-gray-400 line-through">{p.price} TND</p>
                                                )}
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))
                        ) : (
                            // Placeholder cards if no products found
                            [1, 2, 3, 4].map(i => (
                                <div key={i} className="aspect-[4/5] bg-slate-100 rounded-[2.5rem] animate-pulse"></div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* High-Impact Philosophy Section */}
            <section className="py-32 container mx-auto px-6 relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <h2 className="text-5xl lg:text-7xl font-black leading-none tracking-tighter uppercase italic">
                            CRAFTED WITH <br />
                            <span className="text-luxury-gold not-italic">EXCELLENCE.</span>
                        </h2>
                        <p className="text-xl text-gray-500 font-light leading-relaxed">
                            Our philosophy is simple: we blend traditional craftsmanship with modern innovation to create pieces that aren't just worn, but experienced. Every thread, every cut, and every detail is scrutinized to meet the GEOXShop standard.
                        </p>
                        <div className="flex gap-10">
                            <div>
                                <p className="text-4xl font-black text-dark">500+</p>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Curated Designs</p>
                            </div>
                            <div className="w-px bg-gray-200 h-16"></div>
                            <div>
                                <p className="text-4xl font-black text-dark">10K+</p>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Global Members</p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="relative">
                        <div className="absolute -inset-10 bg-primary/20 rounded-full filter blur-[100px] opacity-20 animate-pulse"></div>
                        <img
                            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1500"
                            className="rounded-[4rem] shadow-3xl relative z-10"
                            alt="Quality Textiles"
                        />
                    </div>
                </div>
            </section>

            {/* Amazon-style Big Image CTA */}
            <section className="container mx-auto px-6">
                <div className="relative h-[60vh] rounded-[3rem] overflow-hidden group">
                    <img
                        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110"
                        alt="Join US"
                    />
                    <div className="absolute inset-0 bg-dark/60 backdrop-blur-[2px] opacity-80 group-hover:opacity-60 transition-opacity"></div>
                    <div className="absolute inset-0 flex items-center justify-center text-center p-10">
                        <div className="max-w-3xl space-y-8">
                            <h2 className="text-4xl sm:text-6xl lg:text-8xl font-black text-white italic tracking-tighter uppercase">
                                Ready to <span className="text-luxury-gold not-italic">TRANSFORM</span> Your Wardrobe?
                            </h2>
                            <p className="text-xl text-gray-300 font-light">Join the circle for early access, birthday gifts, and exclusive pricing.</p>
                            <button className="h-20 px-16 bg-white text-dark rounded-full text-xl font-black hover:bg-primary hover:text-white transition-all hover:scale-105">
                                Join The Circle
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
