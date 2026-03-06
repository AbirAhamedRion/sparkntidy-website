import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { MousePointer, CheckSquare, Sparkles, Smile } from 'lucide-react';
import { SectionHeading } from '../ui/Shared';

// Performance: Extract static array outside the component to prevent memory recreation
const steps = [
    { icon: MousePointer, title: "Book Online", desc: "Select service & time." },
    { icon: CheckSquare, title: "We Confirm", desc: "We assign a top-rated cleaner." },
    { icon: Sparkles, title: "We Clean", desc: "Our team makes your home shine." },
    { icon: Smile, title: "You Relax", desc: "Enjoy your free time." }
];

// Performance: Wrapped in memo to prevent unnecessary re-renders
const HowItWorks = memo(({ handleBookNow }) => {
    return (
        // SEO & Accessibility: Use semantic <section>
        <section className="py-32 bg-gray-50 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4">
                <SectionHeading subtitle="Simple Process" title="Book in 4 Simple Steps" align="center" />
                <div className="grid md:grid-cols-4 gap-12 mt-20 relative">
                    {/* Accessibility: Hide decorative line from screen readers */}
                    <div aria-hidden="true" className="hidden md:block absolute top-16 left-0 w-full h-1 bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 -z-0 rounded-full"></div>

                    {steps.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} // Performance: only animate once
                            transition={{ delay: i * 0.2 }}
                            className="relative z-10 flex flex-col items-center text-center group"
                        >
                            <div className="w-32 h-32 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-white mb-8 group-hover:scale-110 transition-transform duration-300 group-hover:border-blue-100">
                                {/* Accessibility: aria-hidden="true" on decorative icons */}
                                <s.icon size={48} className="text-blue-600 group-hover:text-blue-500 transition-colors" aria-hidden="true" />
                            </div>
                            <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg absolute top-0 right-1/4 border-4 border-gray-50 shadow-md">
                                {i + 1}
                            </div>
                            <h4 className="text-2xl font-bold text-gray-900 mb-4">{s.title}</h4>
                            <p className="text-gray-500 text-base leading-relaxed max-w-[220px]">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
                <div className="text-center mt-20">
                    {/* Best Practice: Explicitly define button type */}
                    <button
                        type="button"
                        onClick={() => handleBookNow()}
                        className="bg-blue-600 text-white font-bold py-5 px-12 rounded-full hover:bg-blue-700 transition shadow-2xl text-xl tracking-wide"
                    >
                        Start Booking Now
                    </button>
                </div>
            </div>
        </section>
    );
});

HowItWorks.displayName = 'HowItWorks';
export default HowItWorks;