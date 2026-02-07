import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-24 pb-12 mt-32 rounded-t-[4rem] relative overflow-hidden print:hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full filter blur-[150px] opacity-10"></div>

            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 relative z-10">
                <div className="space-y-8">
                    <Link to="/" className="text-3xl font-black tracking-tighter flex items-center gap-2">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-dark">G</div>
                        <span>GEOX<span className="text-primary-light">SHOP</span></span>
                    </Link>
                    <p className="text-gray-400 font-light leading-relaxed">
                        Your one-stop shop for high-quality products and great design. We believe in quality for everyone.
                    </p>
                    <div className="flex gap-4">
                        {[Facebook, Instagram, Twitter, Github].map((Icon, i) => (
                            <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all duration-300">
                                <Icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-black mb-8 uppercase tracking-widest text-primary-light">Menu</h4>
                    <ul className="space-y-4 text-gray-400 font-medium">
                        <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
                        <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                        <li><Link to="/help" className="hover:text-white transition-colors">Help & Support</Link></li>
                        <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-black mb-8 uppercase tracking-widest text-primary-light">Legal</h4>
                    <ul className="space-y-4 text-gray-400 font-medium">
                        <li><Link to="/legal" className="hover:text-white transition-colors">Legal Notice</Link></li>
                        <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                        <li><Link to="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-black mb-8 uppercase tracking-widest text-primary-light">Contact Us</h4>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-4 text-gray-400">
                            <MapPin className="w-5 h-5 text-gray-600" />
                            <span>123 Elite Plaza, Digital City</span>
                        </li>
                        <li className="flex items-center gap-4 text-gray-400">
                            <Phone className="w-5 h-5 text-gray-600" />
                            <span>+1 (800) GEOX-VIP</span>
                        </li>
                        <li className="flex items-center gap-4 text-gray-400">
                            <Mail className="w-5 h-5 text-gray-600" />
                            <span>support@geoxshop.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm font-bold tracking-widest uppercase">
                <p>© 2024 GEOXSHOP GLOBAL RETAIL</p>
                <div className="flex gap-8">
                    <span>English (US)</span>
                    <span>TND</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
