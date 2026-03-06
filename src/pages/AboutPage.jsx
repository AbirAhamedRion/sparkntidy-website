import React, { memo } from 'react';
import { motion } from 'framer-motion';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const AboutPage = memo(({ content }) => (
    <div className="bg-white overflow-x-hidden w-full">
        {/* SEO & Semantic HTML: Used a header for the page title section */}
        <header className="bg-blue-900 py-24 sm:py-40 text-center text-white relative overflow-hidden px-4">
            {/* Decorative background with accessibility hiding */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" aria-hidden="true"></div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold relative z-10 leading-tight">About Us</h1>
            <p className="text-blue-200 mt-4 sm:mt-6 text-lg sm:text-2xl relative z-10 max-w-2xl mx-auto">The story behind Australia's trusted cleaners</p>
        </header>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} // Performance: Only animate once
                transition={{ duration: 0.8 }}
                // UX: Move image below text on mobile using flex/grid order
                className="order-2 lg:order-1"
            >
                {/* Performance: Added lazy loading and async decoding */}
                <img
                    src={content.aboutImage}
                    alt="Our professional cleaning team"
                    loading="lazy"
                    decoding="async"
                    className="rounded-2xl sm:rounded-[2rem] shadow-2xl w-full object-cover h-64 sm:h-[500px] lg:h-[700px]"
                />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-1 lg:order-2"
            >
                <h2 className="text-blue-600 font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 sm:mb-4">About Us</h2>
                <h3 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 sm:mb-10 leading-tight">{content.aboutTitle}</h3>

                <div className="space-y-4 sm:space-y-6">
                    {/* Safety: Added fallback in case aboutText is undefined during load */}
                    {(content.aboutText || "").split('\n\n').map((paragraph, index) => (
                        <p key={index} className="text-gray-600 text-base sm:text-lg leading-relaxed">{paragraph}</p>
                    ))}
                </div>
            </motion.div>
        </section>
    </div>
));

AboutPage.displayName = 'AboutPage';
export default AboutPage;