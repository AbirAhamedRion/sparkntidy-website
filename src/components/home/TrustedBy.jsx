import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Building, Award, Briefcase, Handshake, Globe, Gem } from 'lucide-react';

const IconMap = {
    "Building": Building,
    "Award": Award,
    "Briefcase": Briefcase,
    "Handshake": Handshake,
    "Globe": Globe,
    "Gem": Gem
};

const TrustedBy = memo(({ content }) => {
    const baseLogos = content.trustedLogos || [];

    // We create 6 identical sets. Animating exactly to -50% will slide 3 sets,
    // and seamlessly snap back to the beginning without any blank spaces.
    const seamlessLogos = [
        ...baseLogos, ...baseLogos, ...baseLogos,
        ...baseLogos, ...baseLogos, ...baseLogos
    ];

    return (
        <section aria-labelledby="trusted-heading" className="bg-white border-b border-gray-100 py-14 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
                <h2 id="trusted-heading" className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">
                    Trusted by Australia's Leading Agencies
                </h2>
            </div>

            <div className="relative flex overflow-hidden group w-full" aria-hidden="true">
                <motion.div
                    // 'w-max' ensures the container doesn't squash the items
                    className="flex py-4 w-max"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 35 }}
                >
                    {seamlessLogos.map((logo, i) => {
                        const Icon = IconMap[logo.icon] || Building;
                        return (
                            <div
                                key={`logo-${i}`}
                                // Padding-right replaces parent gap to make the 50% loop math perfect
                                className="flex flex-shrink-0 items-center gap-3 text-gray-300 hover:text-blue-600 transition duration-500 opacity-80 hover:opacity-100 transform hover:scale-105 pr-16 sm:pr-24"
                            >
                                {logo.image ? (
                                    <img
                                        src={logo.image}
                                        alt={logo.name}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition duration-500"
                                    />
                                ) : (
                                    <>
                                        <Icon size={36} aria-hidden="true" />
                                        <span className="text-2xl font-extrabold tracking-tighter">{logo.name}</span>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
});

TrustedBy.displayName = 'TrustedBy';
export default TrustedBy;