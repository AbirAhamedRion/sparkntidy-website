import React, { memo } from 'react';
import { motion } from 'framer-motion';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const CTA = memo(({ content, handleBookNow }) => (
    // SEO & Accessibility: Changed from <div> to semantic <section>
    <section className="relative py-40 flex items-center justify-center text-center bg-gray-900 overflow-hidden">

        {/* Performance: Changed from CSS backgroundImage to an actual <img> tag to enable lazy loading and async decoding */}
        <motion.img
            src={content.ctaImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            initial={{ scale: 1.1, opacity: 0.2 }}
            whileInView={{ scale: 1, opacity: 0.3 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/95 to-transparent"></div>

        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0 }}
            className="relative z-10 max-w-5xl px-4"
        >
            <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight">Ready for a Spotless Home?</h2>
            <p className="text-2xl text-blue-100 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
                Join 2,000+ happy customers in Sydney. Book your service today and receive our exclusive <span className="font-bold text-yellow-400">$30 OFF</span> discount.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center">
                {/* Best Practice: Explicitly define button type */}
                <button
                    type="button"
                    onClick={() => handleBookNow()}
                    className="bg-yellow-400 text-blue-900 font-bold py-5 px-16 rounded-full text-2xl shadow-2xl hover:bg-yellow-300 transition"
                >
                    Book Now
                </button>
                <a
                    href={`tel:${content.phone}`}
                    className="bg-transparent border-2 border-white/50 text-white font-bold py-5 px-16 rounded-full text-2xl hover:bg-white hover:text-blue-900 transition hover:border-white"
                >
                    Call {content.phone}
                </a>
            </div>
        </motion.div>
    </section>
));

CTA.displayName = 'CTA';
export default CTA;