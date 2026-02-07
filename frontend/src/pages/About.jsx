import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Users2, Rocket, Globe, ShieldCheck, Heart, Award, TrendingUp, Sparkles, Star, Check, Package, Headphones, Shield } from 'lucide-react';
import API from '../api';

const About = () => {
    const [pageContent, setPageContent] = useState(null);

    useEffect(() => {
        const fetchAboutContent = async () => {
            try {
                const { data } = await API.get('/pages/about');
                setPageContent(data.data.content);
            } catch (err) {
                console.log("Using default about content");
            }
        };
        fetchAboutContent();
    }, []);

    const stats = [
        { number: '10K+', label: 'Happy Customers' },
        { number: '500+', label: 'Products' },
        { number: '50+', label: 'Countries' },
        { number: '99%', label: 'Satisfaction' },
    ];

    const features = [
        {
            icon: Package,
            title: 'Premium Quality',
            description: 'Every product is carefully selected and tested to meet our high standards.'
        },
        {
            icon: ShieldCheck,
            title: 'Secure Shopping',
            description: 'Your data and transactions are protected with industry-leading security.'
        },
        {
            icon: Headphones,
            title: '24/7 Support',
            description: 'Our dedicated team is always ready to help you with any questions.'
        },
        {
            icon: TrendingUp,
            title: 'Best Prices',
            description: 'Competitive pricing with regular deals and exclusive member discounts.'
        },
    ];

    const values = [
        {
            icon: Heart,
            title: 'Customer First',
            description: 'Your satisfaction is our top priority. We go above and beyond to ensure you love every purchase.'
        },
        {
            icon: Award,
            title: 'Quality Excellence',
            description: 'We never compromise on quality. Every item is carefully curated and inspected.'
        },
        {
            icon: Globe,
            title: 'Global Reach',
            description: 'From local craftsmanship to worldwide delivery, we connect you to the best products.'
        },
        {
            icon: Sparkles,
            title: 'Innovation',
            description: 'We constantly evolve to bring you the latest trends and shopping experiences.'
        },
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000"
                        alt="Our Story"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-dark/90 via-dark/70 to-primary/40"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6"
                    >
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs font-bold uppercase tracking-wider">
                            <Star className="w-4 h-4 text-luxury-gold fill-luxury-gold" />
                            {pageContent?.hero?.badge || "Our Story"}
                        </div>
                        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight">
                            {pageContent?.hero?.title?.split(' ').map((word, index) => (
                                <span key={index}>
                                    {index === pageContent.hero.title.split(' ').length - 1 ? (
                                        <span className="text-luxury-gold">{word}</span>
                                    ) : (
                                        <>{word} </>
                                    )}
                                </span>
                            )) || (
                                    <>
                                        Welcome to <span className="text-luxury-gold">GEOXSHOP</span>
                                    </>
                                )}
                        </h1>
                        <p className="max-w-3xl mx-auto text-xl text-gray-200 leading-relaxed">
                            {pageContent?.hero?.description || "Your destination for premium fashion and lifestyle products. We bring together quality, style, and affordability."}
                        </p>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2"
                    >
                        <div className="w-1 h-2 bg-white/70 rounded-full"></div>
                    </motion.div>
                </motion.div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="relative inline-block mb-3">
                                    <div className="absolute inset-0 bg-primary/10 blur-xl"></div>
                                    <h3 className="relative text-4xl lg:text-5xl font-black text-primary">{stat.number}</h3>
                                </div>
                                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-20 lg:py-32">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1556905055-8f358a7a4bb4?auto=format&fit=crop&q=80&w=1500"
                                    alt="Our Story"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-luxury-gold/20 rounded-3xl blur-2xl"></div>
                        </motion.div>

                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                                <Rocket className="w-4 h-4" />
                                Our Journey
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-black text-dark leading-tight">
                                Crafting Excellence Since <span className="text-primary">Day One</span>
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                {pageContent?.quality?.description || "What started as a passion for exceptional quality has grown into a trusted destination for thousands of customers worldwide. We believe that everyone deserves access to premium products without compromise."}
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Our team carefully curates each item, ensuring it meets our rigorous standards for quality, durability, and style. From timeless classics to contemporary trends, we bring you products that enhance your lifestyle.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                    <Check className="w-5 h-5 text-green-500" />
                                    Premium Quality
                                </div>
                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                    <Check className="w-5 h-5 text-green-500" />
                                    Fast Shipping
                                </div>
                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                    <Check className="w-5 h-5 text-green-500" />
                                    Easy Returns
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                                <Shield className="w-4 h-4" />
                                Why Choose Us
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-black text-dark">
                                What Makes Us <span className="text-primary">Different</span>
                            </h2>
                        </motion.div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                                    <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-xl font-black text-dark mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Values Section */}
            <section className="py-20 lg:py-32">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-luxury-gold/10 text-luxury-gold text-xs font-bold uppercase tracking-wider">
                                <Heart className="w-4 h-4" />
                                Our Values
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-black text-dark">
                                What We <span className="text-luxury-gold">Stand For</span>
                            </h2>
                            <p className="max-w-2xl mx-auto text-lg text-gray-600">
                                Our core values guide everything we do, from product selection to customer service.
                            </p>
                        </motion.div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass rounded-3xl p-10 hover:shadow-2xl transition-all duration-300 group"
                            >
                                <div className="flex items-start gap-6">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-luxury-gold/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <value.icon className="w-8 h-8 text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-black text-dark mb-3">{value.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{value.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-br from-dark via-primary to-dark">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center space-y-8"
                    >
                        <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight">
                            Ready to Experience the <span className="text-luxury-gold">Difference?</span>
                        </h2>
                        <p className="max-w-2xl mx-auto text-xl text-gray-200">
                            Join thousands of satisfied customers who trust us for their shopping needs.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <a
                                href="/products"
                                className="px-8 py-4 bg-luxury-gold hover:bg-luxury-gold/90 text-dark font-black rounded-xl text-lg transition-all hover:scale-105 shadow-lg"
                            >
                                Shop Now
                            </a>
                            <a
                                href="/contact"
                                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-black rounded-xl text-lg transition-all border-2 border-white/20"
                            >
                                Contact Us
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;
