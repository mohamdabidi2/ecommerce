import React from 'react';
import { Heart, Bell, Sparkles } from 'lucide-react';

const UserPlaceholder = ({ title, Icon }) => {
    return (
        <div className="glass p-32 rounded-[4rem] text-center space-y-8 bg-slate-50/50 border-dashed border-gray-200">
            <Icon className="w-24 h-24 text-gray-200 mx-auto" />
            <div className="space-y-4">
                <h3 className="text-3xl font-black italic tracking-tighter uppercase text-gray-300">{title} Empty.</h3>
                <p className="text-gray-400 font-light max-w-xs mx-auto text-lg leading-relaxed">
                    This section of your bespoke archive is currently being prepared by our digital atelier.
                </p>
            </div>
            <div className="flex justify-center gap-2">
                <Sparkles className="w-5 h-5 text-luxury-gold animate-pulse" />
                <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em]">Development in Progress</span>
            </div>
        </div>
    );
};

export const UserWishlist = () => <UserPlaceholder title="Wishlist" Icon={Heart} />;
export const UserNotifications = () => <UserPlaceholder title="Notifications" Icon={Bell} />;
