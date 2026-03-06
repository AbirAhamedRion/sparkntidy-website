import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ArrowRightCircle } from 'lucide-react';
import { SectionHeading } from '../ui/Shared';
import ReviewsModal from '../booking/ReviewsModal';

const fadeInUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

// Performance: Wrapped in memo to prevent unnecessary re-renders
const Testimonials = memo(({ content }) => {
    const [showAll, setShowAll] = useState(false);

    // Best Practice: Added safety fallback for the array
    const displayTestimonials = (content.testimonials || []).slice(0, 3);

    return (
        <>
            {/* SEO: Changed to semantic <section> */}
            <section className="py-32 bg-blue-900 text-white relative overflow-hidden">
                {/* Accessibility: aria-hidden="true" for decorative background */}
                <div className="absolute opacity-10 top-0 left-0 w-full h-full bg-[url('[https://www.transparenttextures.com/patterns/cubes.png](https://www.transparenttextures.com/patterns/cubes.png)')]" aria-hidden="true"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <SectionHeading subtitle="What They Say" title="Customer Stories" align="center" />

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }} // Performance: animate only once
                        className="grid md:grid-cols-3 gap-10"
                    >
                        {displayTestimonials.map((t, i) => {
                            const rating = t.rating || 5;
                            return (
                                <motion.div
                                    key={i}
                                    variants={fadeInUp}
                                    className="bg-white/10 backdrop-blur-md p-10 rounded-[2rem] border border-white/10 hover:bg-white/15 transition-all duration-300 flex flex-col shadow-2xl"
                                >
                                    {/* Accessibility: Screen-reader friendly rating */}
                                    <div className="flex gap-1.5 mb-8" aria-label={`Rating: ${rating} out of 5 stars`}>
                                        {[...Array(rating)].map((_, r) => (
                                            <Star key={r} size={20} className="text-yellow-400 fill-current" aria-hidden="true" />
                                        ))}
                                        <span className="sr-only">Rating: {rating} out of 5 stars</span>
                                    </div>

                                    <p className="italic text-blue-100 mb-10 leading-relaxed text-lg font-light flex-grow">"{t.text}"</p>

                                    <div className="flex items-center gap-5 mt-auto border-t border-white/10 pt-8">
                                        {/* Performance: Added lazy loading, async decoding, and explicit dimensions */}
                                        <img
                                            src={t.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=random`}
                                            alt={`Photo of ${t.name}`}
                                            loading="lazy"
                                            decoding="async"
                                            width="64"
                                            height="64"
                                            className="w-16 h-16 rounded-full object-cover border-2 border-white/30 shadow-md"
                                        />
                                        <div>
                                            <h5 className="font-bold text-white text-lg">{t.name}</h5>
                                            <span className="text-sm text-blue-300 font-bold tracking-widest uppercase">{t.role}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    <div className="text-center mt-20">
                        {/* Best Practice: Explicit button type */}
                        <motion.button
                            type="button"
                            whileHover={{ scale: 1.05 }}
                            onClick={() => setShowAll(true)}
                            className="inline-flex items-center gap-3 bg-transparent border-2 border-white/30 text-white font-bold py-4 px-10 rounded-full hover:bg-white hover:text-blue-900 transition-all text-lg"
                        >
                            See All Reviews <ArrowRightCircle size={22} aria-hidden="true" />
                        </motion.button>
                    </div>
                </div>
            </section>

            <ReviewsModal
                isOpen={showAll}
                onClose={() => setShowAll(false)}
                testimonials={content.testimonials || []}
            />
        </>
    );
});

Testimonials.displayName = 'Testimonials';
export default Testimonials;