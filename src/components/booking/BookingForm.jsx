import React, { useState, memo } from 'react';
import { Calculator, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const BookingForm = memo(({ handleBookNow }) => {
    const [localData, setLocalData] = useState({name: '', phone: '', address: ''});

    const onCalc = (e) => {
        e.preventDefault(); // Prevents page reload on form submit
        handleBookNow('', localData); // Pass data to modal
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1.0 }}
            className="bg-white p-8 rounded-3xl shadow-2xl border-t-8 border-blue-600 relative z-20"
        >
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-6 py-2 rounded-full uppercase tracking-wider shadow-xl">
                Fast Quote
            </div>
            <h3 className="text-3xl font-extrabold text-gray-900 mb-3 text-center">Get Your Free Quote</h3>
            <p className="text-gray-500 mb-8 text-sm text-center font-medium">Book in 60 seconds. No payment required yet.</p>

            {/* Best Practice: Moved onCalc to form onSubmit to enforce 'required' HTML5 validation */}
            <form onSubmit={onCalc} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                    <input
                        required
                        aria-label="First Name"
                        autoComplete="name"
                        placeholder="First Name"
                        className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
                        value={localData.name}
                        onChange={e => setLocalData({...localData, name: e.target.value})}
                    />
                    <input
                        required
                        type="tel"
                        aria-label="Phone Number"
                        autoComplete="tel"
                        placeholder="Phone"
                        className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
                        value={localData.phone}
                        onChange={e => setLocalData({...localData, phone: e.target.value})}
                    />
                </div>
                <input
                    required
                    aria-label="Property Address"
                    autoComplete="street-address"
                    placeholder="Property Address"
                    className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
                    value={localData.address}
                    onChange={e => setLocalData({...localData, address: e.target.value})}
                />

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg text-lg flex justify-center items-center gap-3 transition-colors">
                    <Calculator size={20} /> Calculate Price
                </button>
                <p className="text-xs text-gray-400 text-center flex items-center justify-center gap-2 mt-4 font-medium">
                    <ShieldCheck size={14} className="text-green-500" /> SSL Secure Encrypted
                </p>
            </form>
        </motion.div>
    );
});

BookingForm.displayName = 'BookingForm';
export default BookingForm;