import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle, X } from 'lucide-react';
import { SectionHeading } from '../ui/Shared';
import { fadeInRight, fadeInLeft } from '../../lib/constants';

// Performance: Extract static data outside the component to prevent memory recreation on re-renders
const otherCompaniesPoints = [
    'Hidden fees and surprise charges.',
    'Unverified contractors.',
    'Harsh chemicals.'
];

const ourCompanyPoints = [
    'Transparent flat-rate pricing.',
    '100% Police checked & insured.',
    'Eco-friendly premium products.'
];

// Performance: Wrapped in memo since this is a purely static presentation component
const Comparison = memo(() => (
    // SEO & Accessibility: Changed from <div> to semantic <section>
    <section className="py-32 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
            <SectionHeading subtitle="Why Choose Us" title="What Makes Us Different?" align="center" />
            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">

                {/* Competitor Column */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInRight}
                    className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-200 opacity-90 hover:opacity-100 transition-opacity"
                >
                    <div className="flex items-center gap-4 mb-10 border-b border-gray-200 pb-8">
                        <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center text-red-500">
                            {/* Accessibility: aria-hidden="true" on decorative icons */}
                            <XCircle size={32} aria-hidden="true" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-400">Other Companies</h3>
                    </div>
                    <ul className="space-y-8">
                        {otherCompaniesPoints.map((text, i) => (
                            <li key={i} className="flex items-start gap-5 text-gray-500 text-lg">
                                <X className="text-red-400 shrink-0 mt-1" size={22} aria-hidden="true" />
                                <span>{text}</span>
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* Call The Cleaners Column */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInLeft}
                    className="bg-blue-600 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden text-white transform md:-translate-y-6 md:scale-105 z-10"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" aria-hidden="true"></div>
                    <div className="flex items-center gap-4 mb-10 border-b border-blue-500 pb-8 relative z-10">
                        <div className="w-14 h-14 rounded-full bg-white text-blue-600 flex items-center justify-center">
                            <CheckCircle size={32} aria-hidden="true" />
                        </div>
                        <h3 className="text-3xl font-extrabold">SparkNtidy</h3>
                    </div>
                    <ul className="space-y-8 relative z-10">
                        {ourCompanyPoints.map((text, i) => (
                            <li key={i} className="flex items-start gap-5">
                                <div className="bg-white/20 p-1.5 rounded-full">
                                    <CheckCircle size={18} className="text-yellow-300" aria-hidden="true" />
                                </div>
                                <span className="font-semibold text-lg leading-snug">{text}</span>
                            </li>
                        ))}
                    </ul>
                </motion.div>

            </div>
        </div>
    </section>
));

Comparison.displayName = 'Comparison';
export default Comparison;
