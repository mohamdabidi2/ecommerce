import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    ShoppingCart,
    Package,
    Users,
    List,
    MessageSquare,
    Settings,
    ChevronRight,
    LogOut,
    Store,
    ShieldCheck,
    User as UserIcon,
    FileText,
    X
} from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const AdminSidebar = ({ isOpen, onClose }) => {
    const { logout } = useAuthStore();
    const location = useLocation();

    const menuItems = [
        { name: 'Overview', icon: LayoutDashboard, path: '/admin' },
        { name: 'Products', icon: Package, path: '/admin/products' },
        { name: 'Categories', icon: List, path: '/admin/categories' },
        { name: 'Orders', icon: ShoppingCart, path: '/admin/orders' },
        { name: 'Users', icon: Users, path: '/admin/users' },
        { name: 'Messages', icon: MessageSquare, path: '/admin/messages' },
        { name: 'Pages', icon: FileText, path: '/admin/cms' },
        { name: 'Settings', icon: Settings, path: '/admin/settings' },
    ];

    return (
        <aside className={`
            w-80 h-screen bg-dark text-white p-8 flex flex-col fixed left-0 top-0 z-[60] shadow-2xl transition-transform duration-300
            ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
            {/* Mobile Close Button */}
            <button
                onClick={onClose}
                className="lg:hidden absolute top-8 right-8 p-2 text-gray-400 hover:text-white transition-colors"
            >
                <X className="w-6 h-6" />
            </button>
            {/* Logo Section */}
            <div className="mb-12 flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                    <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-xl font-black italic tracking-tighter uppercase leading-none">Shop <br /> <span className="text-[10px] text-gray-400 not-italic tracking-[0.3em]">Admin</span></h2>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-grow space-y-2 overflow-y-auto pr-2 custom-scrollbar">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] mb-4 ml-2">Administration</p>
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/admin'}
                            className={`
                                flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group
                                ${isActive
                                    ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'}
                            `}
                        >
                            <div className="flex items-center gap-4">
                                <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-primary'}`} />
                                <span className="font-bold text-sm uppercase tracking-widest">{item.name}</span>
                            </div>
                            <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`} />
                        </NavLink>
                    );
                })}
            </nav>

            {/* Footer Actions */}
            <div className="pt-8 border-t border-white/5 space-y-4">
                <NavLink
                    to="/"
                    className="flex items-center gap-4 p-4 text-gray-400 hover:text-white transition-colors uppercase tracking-[0.2em] text-[10px] font-black"
                >
                    <Store className="w-4 h-4" />
                    View Shop
                </NavLink>
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-4 p-4 text-red-400/60 hover:text-red-400 hover:bg-red-400/5 rounded-2xl transition-all uppercase tracking-[0.2em] text-[10px] font-black"
                >
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </div>

            {/* Aesthetic Glow */}
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/20 rounded-full filter blur-[100px] pointer-events-none"></div>
        </aside>
    );
};

export default AdminSidebar;
