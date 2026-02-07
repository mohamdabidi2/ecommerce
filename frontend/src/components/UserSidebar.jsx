import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    User,
    ShoppingBag,
    Settings,
    Heart,
    Bell,
    LogOut,
    ChevronRight,
    Store,
    Sparkles,
    X,
    ShieldCheck,
    CreditCard,
    MapPin
} from 'lucide-react';
import { motion } from 'framer-motion';
import useAuthStore from '../store/useAuthStore';
import { getImageUrl } from '../utils/imageUrl';

const UserSidebar = ({ isOpen, onClose }) => {
    const { logout, user } = useAuthStore();
    const location = useLocation();

    const menuItems = [
        { name: 'Account Overview', icon: LayoutGrid, path: '/profile' },
        { name: 'Your Orders', icon: ShoppingBag, path: '/profile/orders' },
        { name: 'Login & Security', icon: ShieldCheck, path: '/profile/settings' },
        { name: 'Your Wishlist', icon: Heart, path: '/profile/wishlist' },
        { name: 'Notifications', icon: Bell, path: '/profile/notifications' },
    ];

    return (
        <aside className={`
            w-80 h-screen bg-white border-r border-gray-100 p-8 flex flex-col fixed left-0 top-0 z-[60] transition-transform duration-500 ease-in-out
            ${isOpen ? 'translate-x-0 shadow-2xl shadow-dark/20' : '-translate-x-full lg:translate-x-0'}
        `}>
            {/* Mobile Close Button */}
            <button
                onClick={onClose}
                className="lg:hidden absolute top-8 right-8 p-2 text-gray-400 hover:text-primary transition-colors"
            >
                <X className="w-6 h-6" />
            </button>

            {/* Brand Logo or User Header */}
            <div className="mb-12 flex flex-col items-center">
                <div className="relative mb-6">
                    <div className="w-24 h-24 rounded-[2rem] bg-dark p-1 shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
                        <div className="w-full h-full rounded-[1.8rem] bg-white flex items-center justify-center overflow-hidden border border-gray-100">
                            {user?.avatar ? (
                                <img src={getImageUrl(user.avatar)} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-4xl font-black text-dark italic uppercase">{user?.name?.charAt(0)}</span>
                            )}
                        </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white border-4 border-white shadow-lg">
                        <Sparkles className="w-4 h-4" />
                    </div>
                </div>
                <div className="text-center space-y-1">
                    <h2 className="text-2xl font-black tracking-tighter uppercase italic text-dark">{user?.name}</h2>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 border border-primary/10">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                        <span className="text-[9px] font-black text-primary uppercase tracking-widest">Elite Member</span>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-grow space-y-1.5">
                <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] mb-4 ml-4">Management Hub</p>
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path || (item.path === '/profile' && location.pathname.startsWith('/profile/overview'));
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/profile'}
                            className={`
                                flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 group
                                ${isActive
                                    ? 'bg-dark text-white shadow-xl shadow-dark/20'
                                    : 'text-gray-400 hover:bg-gray-50 hover:text-dark'}
                            `}
                        >
                            <div className="flex items-center gap-4">
                                <item.icon className={`w-5 h-5 transition-transform duration-500 ${isActive ? 'text-primary scale-110' : 'text-gray-300 group-hover:text-primary group-hover:scale-110'}`} />
                                <span className="font-bold text-xs uppercase tracking-widest leading-none">{item.name}</span>
                            </div>
                            <ChevronRight className={`w-4 h-4 transition-all duration-300 ${isActive ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`} />
                        </NavLink>
                    );
                })}
            </nav>

            {/* Bottom Actions */}
            <div className="pt-8 space-y-3">
                <NavLink
                    to="/"
                    className="flex items-center gap-4 px-5 py-4 text-gray-400 hover:text-dark transition-all rounded-2xl hover:bg-gray-50 uppercase tracking-[0.2em] text-[10px] font-black group"
                >
                    <Store className="w-4 h-4 group-hover:text-primary transition-colors" />
                    Return to Store
                </NavLink>
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-4 px-5 py-4 text-gray-400 hover:text-red-500 transition-all rounded-2xl hover:bg-red-50 uppercase tracking-[0.2em] text-[10px] font-black group"
                >
                    <LogOut className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
};

export default UserSidebar;

// Dummy component for icon mapping
const LayoutGrid = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
);
