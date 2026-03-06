import React, { memo } from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../lib/constants';
import BookingForm from '../booking/BookingForm';

// Performance: Wrapped in memo to prevent expensive re-renders
const Hero = memo(({ content, handleBookNow }) => {
    // Generate optimized Unsplash URLs for responsive loading
    const bgImage = content.heroImage || "";
    // If it's unsplash, we can resize it via URL parameters. If not, use as is.
    const isUnsplash = bgImage.includes('images.unsplash.com');

    const bgSmall = isUnsplash ? `${bgImage.split('?')[0]}?auto=format&fit=crop&w=600&q=60` : bgImage;
    const bgMedium = isUnsplash ? `${bgImage.split('?')[0]}?auto=format&fit=crop&w=1200&q=70` : bgImage;
    const bgLarge = isUnsplash ? `${bgImage.split('?')[0]}?auto=format&fit=crop&w=1920&q=80` : bgImage;

    return (
        // SEO & Accessibility: Used semantic <section> linked to the main h1 heading
        <section aria-labelledby="hero-heading" className="relative min-h-[900px] flex items-center overflow-hidden bg-gray-900">
            <div className="absolute inset-0 z-0">
                <img
                    src={bgLarge}
                    srcSet={`${bgSmall} 600w, ${bgMedium} 1200w, ${bgLarge} 1920w`}
                    sizes="100vw"
                    alt="Professional House and Bond Cleaning Service"
                    className="w-full h-full object-cover opacity-40"
                    loading="eager"
                    fetchpriority="high"
                    // Performance: Offload image decoding from the main thread
                    decoding="async"
                />
            </div>

            {/* Accessibility: Hide decorative gradient overlay from screen readers */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-transparent z-0" aria-hidden="true"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid lg:grid-cols-2 gap-20 items-center pt-10 pb-20">
                <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-10 text-white">

                    <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wide text-yellow-300 shadow-sm">
                        {/* Accessibility: Hide decorative icons */}
                        <Star size={16} className="fill-current" aria-hidden="true" /> #1 Rated Cleaning Service
                    </motion.div>

                    <h1 id="hero-heading" className="text-5xl lg:text-7xl font-extrabold leading-tight drop-shadow-2xl tracking-tight">
                        {content.heroTitle}
                    </h1>

                    <p className="text-xl text-blue-100 font-light max-w-lg leading-relaxed border-l-4 border-yellow-400 pl-6">
                        {content.heroSubtitle}
                    </p>

                    <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-base md:text-lg">
                        <div className="flex items-center gap-3">
                            <CheckCircle className="text-green-400 shrink-0" size={24} aria-hidden="true" />
                            <span className="font-medium">Vetted Professionals</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <CheckCircle className="text-green-400 shrink-0" size={24} aria-hidden="true" />
                            <span className="font-medium">Fully Insured</span>
                        </div>
                    </div>

                    <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6 pt-6">
                        <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex-1 text-center hover:bg-white/20 transition duration-300 cursor-default shadow-lg group">
                            <span className="block text-blue-200 text-sm mb-2 uppercase tracking-wide font-bold group-hover:text-white transition">Regular Clean</span>
                            <span className="block text-4xl font-extrabold text-white">${content.pricingRegular}</span>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex-1 text-center hover:bg-white/20 transition duration-300 cursor-default shadow-lg group">
                            <span className="block text-blue-200 text-sm mb-2 uppercase tracking-wide font-bold group-hover:text-white transition">Bond Clean</span>
                            <span className="block text-4xl font-extrabold text-white">${content.pricingBond}</span>
                        </div>
                    </motion.div>
                </motion.div>

                <div className="relative">
                    <BookingForm handleBookNow={handleBookNow} />
                </div>
            </div>
        </section>
    );
});

Hero.displayName = 'Hero';
export default Hero;
