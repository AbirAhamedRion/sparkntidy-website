import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { SectionHeading } from '../ui/Shared';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const FAQ = memo(({ content }) => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        // SEO & Accessibility: Changed from <div> to semantic <section>
        <section className="py-32 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4">
                <SectionHeading subtitle="Common Questions" title="Frequently Asked Questions" />
                <div className="space-y-5">
                    {(content.faqs || []).map((faq, i) => {
                        const isOpen = openIndex === i;

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
                            >
                                {/* Accessibility: Added type, aria-expanded, aria-controls, and id */}
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${i}`}
                                    id={`faq-button-${i}`}
                                    className="w-full text-left p-8 flex justify-between items-center bg-white hover:bg-gray-50 transition"
                                >
                                    <span className="font-bold text-xl text-gray-800 pr-8">{faq.q}</span>

                                    {/* Accessibility: Hide decorative icons from screen readers */}
                                    <div
                                        aria-hidden="true"
                                        className={`p-2 rounded-full ${isOpen ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'} transition-colors`}
                                    >
                                        {isOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            id={`faq-answer-${i}`}
                                            role="region"
                                            aria-labelledby={`faq-button-${i}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="px-8 pb-8 text-gray-600 border-t border-gray-100 leading-relaxed text-lg"
                                        >
                                            <div className="pt-4">{faq.a}</div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
});

FAQ.displayName = 'FAQ';
export default FAQ;