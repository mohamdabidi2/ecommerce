import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader, CheckCircle, Clock, MessageSquare, Headphones } from 'lucide-react';
import API from '../api';
import { showSuccess, showError } from '../utils/toast';

const Contact = () => {
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [pageContent, setPageContent] = useState(null);

    useEffect(() => {
        const fetchContactContent = async () => {
            try {
                const { data } = await API.get('/pages/contact');
                setPageContent(data.data.content);
            } catch (err) {
                console.log("Using default contact content");
            }
        };
        fetchContactContent();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await API.post('/contact', formData);
            setSent(true);
            showSuccess('Message sent successfully!');
            setFormData({ name: '', email: '', message: '' });
        } catch (err) {
            showError('Failed to send message. Please try again or contact us via phone.');
        } finally {
            setLoading(false);
        }
    };

    const contactInfo = [
        {
            icon: Mail,
            title: 'Email Us',
            content: 'support@geoxshop.com',
            link: 'mailto:support@geoxshop.com',
            color: 'from-blue-500 to-blue-600'
        },
        {
            icon: Phone,
            title: 'Call Us',
            content: '+1 (555) 123-4567',
            link: 'tel:+15551234567',
            color: 'from-green-500 to-green-600'
        },
        {
            icon: MapPin,
            title: 'Visit Us',
            content: '123 Commerce St, City, Country',
            link: '#',
            color: 'from-purple-500 to-purple-600'
        },
        {
            icon: Clock,
            title: 'Business Hours',
            content: 'Mon-Fri: 9AM - 6PM',
            link: '#',
            color: 'from-orange-500 to-orange-600'
        },
    ];

    if (sent) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass p-16 rounded-3xl max-w-2xl w-full text-center space-y-6"
                >
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto shadow-xl">
                        <CheckCircle className="w-10 h-10" />
                    </div>
                    <div className="space-y-3">
                        <h2 className="text-4xl font-black text-dark">
                            {pageContent?.success?.title || "Message Sent!"}
                        </h2>
                        <p className="text-gray-600 text-lg">
                            {pageContent?.success?.description || "Thank you for contacting us. We'll get back to you within 24 hours."}
                        </p>
                    </div>
                    <button
                        onClick={() => setSent(false)}
                        className="btn-primary mx-auto"
                    >
                        Send Another Message
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-20">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-primary/5 via-white to-luxury-gold/5 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center space-y-6 max-w-3xl mx-auto"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-gray-200 text-primary text-xs font-bold uppercase tracking-wider">
                            <Headphones className="w-4 h-4" />
                            {pageContent?.header?.badge || "We're Here to Help"}
                        </div>
                        <h1 className="text-5xl lg:text-6xl font-black text-dark leading-tight">
                            {pageContent?.header?.title || (
                                <>
                                    Get in <span className="text-primary">Touch</span>
                                </>
                            )}
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            {pageContent?.header?.description || "Have a question or need assistance? Our team is ready to help you with anything you need."}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <section className="container mx-auto px-6 -mt-10">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Contact Form - Takes 2 columns */}
                    <div className="lg:col-span-2">
                        <motion.form
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            onSubmit={handleSubmit}
                            className="glass rounded-3xl p-8 lg:p-12 space-y-8"
                        >
                            <div className="space-y-2">
                                <h2 className="text-3xl font-black text-dark">Send Us a Message</h2>
                                <p className="text-gray-600">Fill out the form below and we'll get back to you as soon as possible.</p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Full Name *</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="John Doe"
                                        className="w-full h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 ring-primary/20 transition-all outline-none text-sm font-medium"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Email Address *</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="john@example.com"
                                        className="w-full h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 ring-primary/20 transition-all outline-none text-sm font-medium"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Your Message *</label>
                                <textarea
                                    required
                                    placeholder="Tell us how we can help you..."
                                    rows="6"
                                    className="w-full px-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 ring-primary/20 transition-all outline-none text-sm font-medium resize-none"
                                    value={formData.message}
                                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-14 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                            >
                                {loading ? (
                                    <>
                                        <Loader className="w-5 h-5 animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Send Message
                                    </>
                                )}
                            </button>

                            <p className="text-center text-xs text-gray-500">
                                We typically respond within 24 hours
                            </p>
                        </motion.form>
                    </div>

                    {/* Contact Information - Takes 1 column */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-4"
                        >
                            <h3 className="text-2xl font-black text-dark mb-6">Contact Information</h3>

                            {contactInfo.map((info, index) => (
                                <motion.a
                                    key={index}
                                    href={info.link}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    className="glass rounded-2xl p-6 flex items-start gap-4 hover:shadow-xl transition-all group block"
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform`}>
                                        <info.icon className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{info.title}</h4>
                                        <p className="text-sm font-semibold text-dark truncate">{info.content}</p>
                                    </div>
                                </motion.a>
                            ))}
                        </motion.div>

                        {/* Additional Info Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            className="bg-gradient-to-br from-dark to-primary rounded-2xl p-8 text-white space-y-4"
                        >
                            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                                <MessageSquare className="w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-black">Quick Response</h4>
                            <p className="text-white/80 text-sm leading-relaxed">
                                Our support team is available to assist you. Average response time is less than 2 hours during business hours.
                            </p>
                            <div className="pt-2 border-t border-white/10">
                                <p className="text-xs text-white/60 uppercase tracking-wider font-bold">Available 24/7</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ or Quick Help Section */}
            <section className="container mx-auto px-6 mt-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass rounded-3xl p-12 text-center"
                >
                    <h3 className="text-3xl font-black text-dark mb-4">Need Help Right Away?</h3>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Check out our Help Center for instant answers to common questions, or browse our FAQs for quick solutions.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <a
                            href="/help"
                            className="px-6 py-3 bg-white border-2 border-gray-200 hover:border-primary text-dark font-bold rounded-xl transition-all"
                        >
                            Visit Help Center
                        </a>
                        <a
                            href="/products"
                            className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl transition-all"
                        >
                            Continue Shopping
                        </a>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default Contact;
