import React, { memo } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const WhatsAppButton = memo(({ number }) => {
    if (!number) return null;

    return (
        <motion.a
            href={`https://wa.me/${number}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-gray-600 text-white p-3 sm:p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-gray-700 transition duration-300"
            style={{ boxShadow: "0 4px 14px rgba(0,0,0,0.25)" }}
        >
            {/* Accessibility: Hide decorative icon from screen readers to prevent redundant reading */}
            <MessageCircle size={28} className="sm:w-8 sm:h-8" fill="white" aria-hidden="true" />
        </motion.a>
    );
});

WhatsAppButton.displayName = 'WhatsAppButton';
export default WhatsAppButton;