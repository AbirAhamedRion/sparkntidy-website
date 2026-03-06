import React, { useState, memo } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const Navbar = memo(({ content, navigate, handleBookNow }) => {
    const [isOpen, setIsOpen] = useState(false);
    const navLinkClass = "cursor-pointer font-semibold text-sm uppercase tracking-wide transition-all duration-300 text-gray-600 hover:text-blue-600";

    return (
        <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl shadow-lg transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-24 items-center">

                    {/* Accessibility: Added role, tabIndex, and keyboard event for Logo */}
                    <div
                        className="flex items-center cursor-pointer py-2"
                        onClick={() => navigate('home')}
                        role="link"
                        tabIndex={0}
                        aria-label="Go to home page"
                        onKeyDown={(e) => { if (e.key === 'Enter') navigate('home'); }}
                    >
                        {content.logoType === 'image' && content.logoImage ? (
                            // FIXED: Removed hardcoded width/height, increased tailwind height to h-16 (mobile) and h-20 (desktop), added max-width
                            <img
                                src={content.logoImage}
                                alt="Call The Cleaners Logo"
                                className="h-16 sm:h-20 w-auto max-w-[200px] sm:max-w-[280px] object-contain drop-shadow-sm"
                                fetchpriority="high"
                                loading="eager"
                                decoding="async"
                            />
                        ) : (
                            <div className="flex flex-col">
                                <h1 className="text-3xl font-extrabold text-blue-700 tracking-tighter leading-none whitespace-pre-line">
                                    {content.logoText || "CALL THE\nCLEANERS"}
                                </h1>
                            </div>
                        )}
                    </div>

                    <div className="hidden md:flex items-center space-x-10">
                        {['home', 'services', 'about', 'contact'].map((item) => (
                            <span
                                key={item}
                                onClick={() => navigate(item)}
                                className={navLinkClass}
                                // Accessibility: Made text links keyboard navigable
                                role="link"
                                tabIndex={0}
                                onKeyDown={(e) => { if (e.key === 'Enter') navigate(item); }}
                            >
                                {item}
                            </span>
                        ))}
                        <div className="hidden lg:flex flex-col items-end border-r border-gray-200 pr-8">
                            <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Book via Phone</span>
                            <a href={`tel:${content.phone}`} className="text-lg font-bold text-gray-900 leading-none hover:text-blue-600 transition">
                                {content.phone}
                            </a>
                        </div>
                        <button
                            type="button"
                            onClick={() => handleBookNow()}
                            className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-3.5 px-8 rounded-full shadow-xl transition-all duration-300"
                        >
                            Get a Quote
                        </button>
                    </div>

                    <div className="flex items-center md:hidden">
                        {/* Accessibility: Dynamic aria-label and aria-expanded */}
                        <button
                            type="button"
                            aria-label={isOpen ? "Close Menu" : "Open Menu"}
                            aria-expanded={isOpen}
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition"
                        >
                            {isOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
                    >
                        <div className="flex flex-col px-6 py-6 space-y-4">
                            {['home', 'services', 'about', 'contact'].map((item) => (
                                <button
                                    type="button"
                                    key={item}
                                    onClick={() => { navigate(item); setIsOpen(false); }}
                                    className="text-left font-bold text-xl text-gray-800 border-b border-gray-100 pb-3 capitalize"
                                >
                                    {item}
                                </button>
                            ))}
                            <button
                                type="button"
                                onClick={() => { setIsOpen(false); handleBookNow(); }}
                                className="bg-blue-600 text-white py-4 rounded-xl font-bold mt-4 shadow-lg text-lg"
                            >
                                Book Now
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
});

Navbar.displayName = 'Navbar';
export default Navbar;