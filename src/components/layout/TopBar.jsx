import React, { memo } from 'react';
import { Phone, Mail, Tag } from 'lucide-react';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const TopBar = memo(({ content }) => {
    if (!content.showOffer) return null;
    const bgClass = content.offerColor || "bg-slate-900";

    return (
        <div className={`${bgClass} text-slate-300 text-xs md:text-sm py-3 px-4 hidden lg:flex justify-between items-center border-b border-white/10 transition-colors duration-300 z-[60] relative`}>
            <div className="flex gap-8">
                <a
                    href={`tel:${content.phone}`}
                    aria-label={`Call us at ${content.phone}`}
                    className="flex items-center gap-2 hover:text-white transition font-medium"
                >
                    {/* Accessibility: Hide decorative icon from screen readers */}
                    <Phone size={14} aria-hidden="true" /> {content.phone}
                </a>
                <a
                    href={`mailto:${content.email}`}
                    aria-label={`Email us at ${content.email}`}
                    className="flex items-center gap-2 hover:text-white transition font-medium"
                >
                    <Mail size={14} aria-hidden="true" /> {content.email}
                </a>
            </div>
            <div className="flex gap-6 items-center">
        <span className="font-bold text-yellow-400 animate-pulse flex items-center gap-2">
            <Tag size={14} aria-hidden="true" /> {content.offerText}
        </span>
                {/* Accessibility: Hide decorative separator from screen readers */}
                <span className="text-slate-500" aria-hidden="true">|</span>
                <span>Sydney • Melbourne • Canberra</span>
            </div>
        </div>
    );
});

TopBar.displayName = 'TopBar';
export default TopBar;