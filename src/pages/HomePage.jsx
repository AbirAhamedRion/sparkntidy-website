import React, { memo, useMemo } from 'react';
import Hero from '../components/home/Hero';
import Gallery from '../components/home/Gallery';
import TrustedBy from '../components/home/TrustedBy';
import ServicesList from '../components/home/ServicesList';
import Comparison from '../components/home/Comparison';
import HowItWorks from '../components/home/HowItWorks';
import Testimonials from '../components/home/Testimonials';
import FAQ from '../components/home/FAQ';
import CTA from '../components/home/CTA';
import { SectionHeading } from '../components/ui/Shared';
import SeoHead from '../components/ui/SeoHead';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const HomePage = memo(({ content, navigate, handleBookNow }) => {

    // Performance: Memoize the schema object so it isn't recreated on every render
    const schema = useMemo(() => ({
        "@context": "[https://schema.org](https://schema.org)",
        "@type": "LocalBusiness",
        "name": "Call The Cleaners",
        "image": content.heroImage,
        "telephone": content.phone,
        "email": content.email,
        "priceRange": "$$"
    }), [content.heroImage, content.phone, content.email]);

    return (
        <div className="w-full overflow-x-hidden">
            <SeoHead
                title="Best Cleaning Services Sydney | Call The Cleaners"
                description="Professional house cleaning, bond cleaning, and office cleaning in Sydney."
                schema={schema}
            />

            <Hero content={content} handleBookNow={handleBookNow} />
            <TrustedBy content={content} />

            <section className="py-20 sm:py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <SectionHeading subtitle="What We Do" title="Professional Cleaning Services" />
                    <ServicesList content={content} limit={6} handleBookNow={handleBookNow} />
                    <div className="text-center mt-12 sm:mt-20">
                        {/* Best Practice: Added type="button" */}
                        <button
                            type="button"
                            onClick={() => { navigate('services'); window.scrollTo({ top: 0, behavior: 'instant' }); }}
                            className="text-blue-600 font-bold text-lg sm:text-xl border-b-2 border-blue-600 hover:text-blue-800 hover:border-blue-800 transition pb-1"
                        >
                            View All Services
                        </button>
                    </div>
                </div>
            </section>

            <Gallery content={content} />
            <Comparison />
            <HowItWorks handleBookNow={handleBookNow} />
            <Testimonials content={content} />

            <section className="py-20 sm:py-32 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <FAQ content={content} />
                </div>
            </section>

            <CTA content={content} handleBookNow={handleBookNow} />
        </div>
    );
});

HomePage.displayName = 'HomePage';
export default HomePage;