import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/Shared';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const Gallery = memo(({ content }) => {
    return (
        <section className="py-28 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4">
                <SectionHeading subtitle="Our Results" title="Before & After" align="center" />
                <div className="grid md:grid-cols-2 gap-10 mt-12">
                    {(content.gallery || []).map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="bg-gray-50 rounded-3xl p-6 shadow-sm border border-gray-200"
                        >
                            <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">{item.title}</h3>
                            <div className="flex gap-4 h-64">
                                <div className="flex-1 relative rounded-xl overflow-hidden group">
                                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-md">BEFORE</span>
                                    {/* Performance: Added decoding="async" to offload image decoding from main thread */}
                                    <img
                                        src={item.before}
                                        alt={`${item.title} Before Cleaning`}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        width="300"
                                        height="256"
                                    />
                                </div>
                                <div className="flex-1 relative rounded-xl overflow-hidden group">
                                    <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-md">AFTER</span>
                                    <img
                                        src={item.after}
                                        alt={`${item.title} After Cleaning`}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        width="300"
                                        height="256"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
});

Gallery.displayName = 'Gallery';
export default Gallery;