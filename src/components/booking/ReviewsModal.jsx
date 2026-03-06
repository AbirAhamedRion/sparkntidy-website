import React, { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X } from 'lucide-react';

// Performance: Wrapped in memo to prevent unnecessary re-renders when the modal is closed
const ReviewsModal = memo(({ isOpen, onClose, testimonials }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                    onClick={onClose}
                >
                    <motion.div
                        // Accessibility: Modal dialog attributes for screen readers
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="reviews-modal-title"
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.95 }}
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[85vh] flex flex-col relative overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-8 border-b flex justify-between items-center bg-gray-50">
                            <h3 id="reviews-modal-title" className="text-3xl font-bold text-gray-900">All Customer Reviews</h3>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close reviews"
                                className="p-2 hover:bg-gray-200 rounded-full transition"
                            >
                                <X size={28} aria-hidden="true" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-10 bg-gray-100">
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {(testimonials || []).map((t, i) => {
                                    const rating = t.rating || 5;
                                    return (
                                        <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col">

                                            {/* Accessibility: Added sr-only text for star ratings */}
                                            <div className="flex gap-1 mb-6" aria-label={`Rating: ${rating} out of 5 stars`}>
                                                {[...Array(rating)].map((_, r) => (
                                                    <Star key={r} size={18} className="text-yellow-400 fill-current" aria-hidden="true" />
                                                ))}
                                                <span className="sr-only">Rating: {rating} out of 5 stars</span>
                                            </div>

                                            <p className="text-gray-600 mb-8 italic flex-grow">"{t.text}"</p>

                                            <div className="flex items-center gap-4 pt-6 border-t">
                                                {/* Performance: Added lazy loading to off-screen avatars */}
                                                <img
                                                    src={t.image}
                                                    alt={`Photo of ${t.name}`}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="w-12 h-12 rounded-full object-cover"
                                                />
                                                <div>
                                                    <h5 className="font-bold text-gray-900">{t.name}</h5>
                                                    <span className="text-xs text-gray-500 uppercase">{t.role}</span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
});

ReviewsModal.displayName = 'ReviewsModal';
export default ReviewsModal;