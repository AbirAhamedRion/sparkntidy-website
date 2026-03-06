import React, { memo } from 'react';
import ServicesList from '../components/home/ServicesList';
import CTA from '../components/home/CTA';
import SeoHead from '../components/ui/SeoHead';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const ServicesPage = memo(({ content, handleBookNow }) => (
    <div className="bg-gray-50 min-h-screen w-full overflow-x-hidden">
        {/* SEO: Dynamic Head Management for Services Page */}
        <SeoHead
            title="Our Professional Cleaning Services | SparkNtidy"
            description="Explore our full range of cleaning services in Sydney including End of Lease, Regular House Cleaning, Deep Cleaning, and more."
        />

        {/* SEO & Semantic HTML: Using header tag for the title section */}
        <header className="bg-blue-900 py-24 sm:py-40 text-center text-white relative overflow-hidden px-4">
            {/* Decorative background with accessibility hide */}
            <div
                className="absolute inset-0 bg-[url('[https://www.transparenttextures.com/patterns/cubes.png](https://www.transparenttextures.com/patterns/cubes.png)')] opacity-10"
                aria-hidden="true"
            ></div>

            <h1 className="text-4xl sm:text-6xl font-extrabold relative z-10 leading-tight tracking-tight">
                Our Services
            </h1>
            <p className="text-blue-200 mt-4 sm:mt-6 text-lg sm:text-2xl max-w-2xl mx-auto relative z-10 font-light leading-relaxed">
                Comprehensive cleaning solutions tailored for every need
            </p>
        </header>

        {/* SEO & Semantic HTML: Main content wrapper */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-32">
            <ServicesList content={content} handleBookNow={handleBookNow} />
        </main>

        <CTA content={content} handleBookNow={handleBookNow} />
    </div>
));

ServicesPage.displayName = 'ServicesPage';
export default ServicesPage;