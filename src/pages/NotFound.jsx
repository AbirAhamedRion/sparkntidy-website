import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Home, Search, MessageCircle } from 'lucide-react';
import SeoHead from '../components/ui/SeoHead';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const NotFound = memo(({ navigate }) => {
    return (
        <main className="min-h-screen bg-white flex items-center justify-center px-4 py-24">
            {/* SEO: Explicitly set page title and description for the 404 state */}
            <SeoHead
                title="404 - Page Not Found | Call The Cleaners"
                description="The page you are looking for does not exist. Return to Call The Cleaners home for professional cleaning services in Sydney."
            />

            <div className="max-w-2xl w-full text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="relative inline-block">
                        {/* Visual Depth: Large 404 with backdrop effect */}
                        <h1 className="text-[10rem] sm:text-[12rem] font-black text-blue-50 leading-none select-none">404</h1>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Search className="w-16 h-16 sm:w-24 sm:h-24 text-blue-600 animate-bounce" aria-hidden="true" />
                        </div>
                    </div>
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-4 tracking-tight">Oops! Page not found</h2>
                <p className="text-gray-500 text-lg mt-4 mb-10 max-w-md mx-auto leading-relaxed">
                    We couldn't find the page you were looking for. It might have been moved, renamed, or deleted.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        type="button"
                        onClick={() => navigate('home')}
                        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95"
                    >
                        <Home size={20} aria-hidden="true" /> Back to Home
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('contact')}
                        className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-4 px-8 rounded-2xl transition-all active:scale-95"
                    >
                        <MessageCircle size={20} aria-hidden="true" /> Contact Support
                    </button>
                </div>

                {/* SEO Strategy: Internal Links help search engine spiders re-index your site from the 404 page */}
                <div className="mt-16 pt-8 border-t border-gray-100">
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Popular Pages</p>
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
                        {['services', 'about', 'contact'].map((item) => (
                            <button
                                key={item}
                                type="button"
                                onClick={() => navigate(item)}
                                className="text-blue-600 font-bold hover:text-blue-800 hover:underline capitalize transition-colors"
                            >
                                {item} Cleaning
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
});

NotFound.displayName = 'NotFound';
export default NotFound;