import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const ServicesList = memo(({ content, limit = null, handleBookNow }) => {
    const displayServices = limit ? content.services.slice(0, limit) : content.services;

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {displayServices.map((service, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} // Performance: only animate once
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group relative overflow-hidden h-full border border-gray-100"
                >
                    <div className="h-64 overflow-hidden relative">
                        {/* Performance: Added decoding="async" and fixed fallback URL */}
                        <img
                            src={service.image || "[https://images.unsplash.com/photo-1581578731117-10d52143b0e8?auto=format&fit=crop&w=800&q=80](https://images.unsplash.com/photo-1581578731117-10d52143b0e8?auto=format&fit=crop&w=800&q=80)"}
                            alt={`Professional ${service.title} service`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            width="400"
                            height="256"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" aria-hidden="true"></div>
                        <div className="absolute bottom-6 left-6 text-white">
                            <h3 className="text-2xl font-bold mb-1 group-hover:text-yellow-300 transition-colors">{service.title}</h3>
                        </div>
                    </div>

                    <div className="p-8 flex flex-col flex-grow relative z-10 bg-white">
                        <p className="text-gray-500 mb-8 flex-grow leading-relaxed text-base">{service.desc}</p>

                        <div className="flex justify-between items-center pt-6 border-t border-gray-100 mt-auto">
                            <span className="text-blue-900 font-extrabold text-2xl">{service.price}</span>

                            {/* Accessibility & Best Practices: Explicit type, aria-label, and hidden icon */}
                            <button
                                type="button"
                                onClick={() => handleBookNow(service.title)}
                                aria-label={`Book ${service.title} now`}
                                className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center gap-2 text-sm uppercase tracking-wide whitespace-nowrap"
                            >
                                Book Now <ChevronDown className="-rotate-90" size={16} aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
});

ServicesList.displayName = 'ServicesList';
export default ServicesList;