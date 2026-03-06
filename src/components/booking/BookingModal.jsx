import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, ArrowRightCircle, ChevronDown } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, sanitizedAppId } from '../../lib/firebase';
import { PRICING } from '../../lib/constants';
import { useAuth } from '../../context/AuthContext';
import emailjs from '@emailjs/browser';

// --- CONFIGURATION ---
const EMAILJS_SERVICE_ID = "service_zusaj69";
const EMAILJS_TEMPLATE_ID = "template_sdsqszr";
const EMAILJS_PUBLIC_KEY = "iI-Il8GP6gb533KFT";

const sendBookingNotification = async (bookingData) => {
    try {
        const templateParams = {
            to_name: "Admin",
            from_name: bookingData.name,
            phone: bookingData.phone,
            email: bookingData.email,
            address: bookingData.address,
            service: bookingData.service,
            package: bookingData.package,
            date: bookingData.date,
            total_price: bookingData.totalPrice,
            message: `New booking request for ${bookingData.service} (${bookingData.package}) on ${bookingData.date}. Total: $${bookingData.totalPrice}`
        };

        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams,
            EMAILJS_PUBLIC_KEY
        );
        console.log("Email sent successfully");
    } catch (e) {
        console.error("EmailJS error:", e);
    }
};

// Performance: Wrapped in memo to prevent unnecessary background re-renders
const BookingModal = memo(({ isOpen, onClose, selectedService, prefillData, content }) => {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', date: '',
        address: '',
        service: selectedService || '',
        packageId: '2b1b',
        extras: {},
        windows: 'none', walls: 'none', balcony: 'none'
    });

    const [totalPrice, setTotalPrice] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        if(isOpen) {
            setFormData(prev => ({
                ...prev,
                service: selectedService || prev.service,
                ...(prefillData || {})
            }));
        }
    }, [isOpen, selectedService, prefillData]);

    useEffect(() => {
        let total = 0;
        const selectedPkg = PRICING.packages.find(p => p.id === formData.packageId);
        if (selectedPkg) total += selectedPkg.price;

        PRICING.addons.forEach(addon => {
            if (addon.type === 'checkbox' && formData.extras[addon.id]) total += addon.price;
            else if (addon.type === 'counter' && formData.extras[addon.id] > 0) total += (formData.extras[addon.id] * addon.price);
        });

        const wallOption = PRICING.walls.find(w => w.id === formData.walls);
        if (wallOption) total += wallOption.price;
        const balconyOption = PRICING.balcony.find(b => b.id === formData.balcony);
        if (balconyOption) total += balconyOption.price;

        if (formData.extras['windows_in'] || formData.extras['windows_out']) {
            const bedCount = selectedPkg ? selectedPkg.beds : 0;
            const winRates = PRICING.windows || { small: 50, medium: 100, large: 160 };

            let winPrice = winRates.small;
            if (bedCount >= 4 && bedCount <= 6) winPrice = winRates.medium;
            if (bedCount >= 7) winPrice = winRates.large;

            if (formData.extras['windows_in']) total += winPrice;
            if (formData.extras['windows_out']) total += winPrice;
        }

        setTotalPrice(total);
    }, [formData]);

    const handleExtraChange = (id, type, val) => {
        setFormData(prev => ({ ...prev, extras: { ...prev.extras, [id]: type === 'checkbox' ? val : Math.max(0, val) } }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const lastBookingTime = localStorage.getItem('lastBookingTime');
        if (lastBookingTime && Date.now() - parseInt(lastBookingTime) < 60000) {
            alert("Please wait a moment before sending another booking request.");
            return;
        }

        setSubmitting(true);
        try {
            const pkgLabel = PRICING.packages.find(p => p.id === formData.packageId)?.label;
            const finalData = {
                ...formData,
                package: pkgLabel,
                totalPrice: totalPrice,
                createdAt: serverTimestamp(),
                status: 'New',
                source: 'Calculator Modal'
            };

            // 1. Save to Firestore (Database)
            await addDoc(collection(db, 'artifacts', sanitizedAppId, 'public', 'data', 'bookings'), finalData);

            // 2. Send Email via EmailJS
            await sendBookingNotification(finalData);

            localStorage.setItem('lastBookingTime', Date.now().toString());
            setSuccess(true);
        } catch (err) { console.error("Booking failed", err); }
        finally { setSubmitting(false); }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                        initial={{ scale: 0.95, opacity: 0, y: 100 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 100 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full max-w-2xl max-h-[92svh] sm:max-h-[90vh] flex flex-col relative overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Mobile Drag Handle Indicator (Visual Only) */}
                        <div className="w-full flex justify-center pt-2 sm:hidden bg-blue-600 absolute top-0 left-0 z-50">
                            <div className="w-12 h-1.5 bg-white/30 rounded-full"></div>
                        </div>

                        {/* Sticky Header */}
                        <div className="bg-blue-600 p-5 sm:p-6 pt-6 sm:pt-6 text-white flex justify-between items-center shrink-0 relative z-40">
                            <div>
                                <h3 id="modal-title" className="text-xl sm:text-2xl font-bold leading-tight">Instant Quote</h3>
                                <p className="text-blue-100 text-xs sm:text-sm mt-0.5">Customize your cleaning package</p>
                            </div>
                            {/* Accessibility: Added aria-label and type="button" */}
                            <button type="button" onClick={onClose} aria-label="Close modal" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-white">
                                <X size={20} className="sm:w-6 sm:h-6" aria-hidden="true" />
                            </button>
                        </div>

                        {/* Scrollable Form Body */}
                        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-white overscroll-contain pb-6 sm:pb-6">
                            {success ? (
                                <div className="text-center py-12 sm:py-16">
                                    <div className="bg-green-100 w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mx-auto mb-5 text-green-600">
                                        <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12" aria-hidden="true" />
                                    </div>
                                    <h4 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Booking Received!</h4>
                                    <p className="text-gray-500 mb-8 text-base">We will contact you shortly to confirm your slot.</p>
                                    <button type="button" onClick={onClose} className="bg-blue-600 text-white px-8 py-3.5 rounded-full font-bold shadow-lg text-base hover:bg-blue-700 active:scale-95 transition">
                                        Close Window
                                    </button>
                                </div>
                            ) : (
                                <form id="booking-modal-form" onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 w-full">

                                    {/* Personal Info Grid - Responsive & Accessible */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                        <input
                                            required
                                            aria-label="First and Last Name"
                                            autoComplete="name"
                                            className="w-full p-3.5 sm:p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-base sm:text-sm transition-all"
                                            placeholder="First & Last Name"
                                            value={formData.name}
                                            onChange={e => setFormData({...formData, name: e.target.value})}
                                        />
                                        <input
                                            required
                                            type="tel"
                                            aria-label="Phone Number"
                                            autoComplete="tel"
                                            className="w-full p-3.5 sm:p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-base sm:text-sm transition-all"
                                            placeholder="Phone Number"
                                            value={formData.phone}
                                            onChange={e => setFormData({...formData, phone: e.target.value})}
                                        />
                                    </div>
                                    <input
                                        required
                                        aria-label="Property Address"
                                        autoComplete="street-address"
                                        className="w-full p-3.5 sm:p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-base sm:text-sm transition-all"
                                        placeholder="Property Address (Street, Suburb)"
                                        value={formData.address}
                                        onChange={e => setFormData({...formData, address: e.target.value})}
                                    />
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                        <input
                                            required
                                            type="email"
                                            aria-label="Email Address"
                                            autoComplete="email"
                                            className="w-full p-3.5 sm:p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-base sm:text-sm transition-all"
                                            placeholder="Email Address"
                                            value={formData.email}
                                            onChange={e => setFormData({...formData, email: e.target.value})}
                                        />
                                        <input
                                            type="date"
                                            required
                                            aria-label="Booking Date"
                                            className="w-full p-3.5 sm:p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-base sm:text-sm transition-all min-h-[50px]"
                                            value={formData.date}
                                            onChange={e => setFormData({...formData, date: e.target.value})}
                                        />
                                    </div>

                                    {/* Package Selector */}
                                    <div className="space-y-2 border-t border-gray-100 pt-5">
                                        <label htmlFor="packageId" className="font-bold text-gray-800 text-sm">Home Size (Base Package)</label>
                                        <div className="relative">
                                            <select
                                                id="packageId"
                                                className="w-full p-3.5 sm:p-4 border border-blue-200 rounded-xl bg-blue-50 text-blue-900 font-bold text-base sm:text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 appearance-none pr-10"
                                                value={formData.packageId}
                                                onChange={e => setFormData({...formData, packageId: e.target.value})}
                                            >
                                                {PRICING.packages.map(p => <option key={p.id} value={p.id}>{p.label} - ${p.price}</option>)}
                                            </select>
                                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-600 pointer-events-none" size={20} aria-hidden="true" />
                                        </div>
                                    </div>

                                    {/* Addons Grid */}
                                    <div>
                                        <span className="font-bold text-gray-800 block mb-3 text-sm">Extra Services</span>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {PRICING.addons.map(addon => (
                                                <label key={addon.id} className="flex justify-between items-center p-3 sm:p-3.5 border border-gray-200 rounded-xl hover:bg-blue-50/50 hover:border-blue-200 cursor-pointer group transition-colors active:bg-blue-50">
                                                    <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-900 flex items-center gap-2">
                                                        {addon.label} <span className="text-[10px] sm:text-xs font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">+${addon.price}</span>
                                                    </span>
                                                    {addon.type === 'checkbox' ? (
                                                        <input
                                                            type="checkbox"
                                                            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                                            checked={!!formData.extras[addon.id]}
                                                            onChange={(e) => handleExtraChange(addon.id, 'checkbox', e.target.checked)}
                                                        />
                                                    ) : (
                                                        <input
                                                            type="number"
                                                            min="0"
                                                            aria-label={`Quantity for ${addon.label}`}
                                                            className="w-14 p-1.5 border border-gray-300 rounded-lg text-center text-base sm:text-sm focus:outline-none focus:border-blue-500 bg-white"
                                                            onClick={e=>e.stopPropagation()}
                                                            value={formData.extras[addon.id] || 0}
                                                            onChange={(e) => handleExtraChange(addon.id, 'counter', parseInt(e.target.value))}
                                                        />
                                                    )}
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Specialized Dropdowns */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-2">
                                        <div className="bg-gray-50 p-4 sm:p-5 rounded-xl border border-gray-200">
                                            <span className="text-xs font-extrabold text-blue-900 block mb-3 uppercase tracking-wider">Window Cleaning</span>
                                            <div className="space-y-3">
                                                <label className="flex items-center gap-3 text-sm rounded cursor-pointer group">
                                                    <input type="checkbox" className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500" checked={!!formData.extras['windows_in']} onChange={e => handleExtraChange('windows_in', 'checkbox', e.target.checked)} />
                                                    <span className="font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">Interior Windows & Doors</span>
                                                </label>
                                                <label className="flex items-center gap-3 text-sm rounded cursor-pointer group">
                                                    <input type="checkbox" className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500" checked={!!formData.extras['windows_out']} onChange={e => handleExtraChange('windows_out', 'checkbox', e.target.checked)} />
                                                    <span className="font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">Exterior Windows</span>
                                                </label>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 p-4 sm:p-5 rounded-xl border border-gray-200 space-y-4">
                                            <div>
                                                <label htmlFor="walls" className="text-xs font-extrabold text-blue-900 block mb-2 uppercase tracking-wider">Spot Clean Walls</label>
                                                <select
                                                    id="walls"
                                                    className="w-full p-2.5 border border-gray-300 rounded-lg text-base sm:text-sm bg-white font-medium outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                                                    value={formData.walls}
                                                    onChange={e => setFormData({...formData, walls: e.target.value})}
                                                >
                                                    {PRICING.walls.map(w => <option key={w.id} value={w.id}>{w.label} {w.price > 0 ? `(+$${w.price})` : ''}</option>)}
                                                </select>
                                            </div>
                                            <div>
                                                <label htmlFor="balcony" className="text-xs font-extrabold text-blue-900 block mb-2 uppercase tracking-wider">Balcony / Patio / Deck</label>
                                                <select
                                                    id="balcony"
                                                    className="w-full p-2.5 border border-gray-300 rounded-lg text-base sm:text-sm bg-white font-medium outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                                                    value={formData.balcony}
                                                    onChange={e => setFormData({...formData, balcony: e.target.value})}
                                                >
                                                    {PRICING.balcony.map(b => <option key={b.id} value={b.id}>{b.label} {b.price > 0 ? `(+$${b.price})` : ''}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            )}
                        </div>

                        {/* Sticky Footer (Outside Scroll Area) */}
                        {!success && (
                            <div className="p-4 sm:p-6 pb-6 sm:pb-6 bg-slate-50 border-t border-gray-200 flex flex-row justify-between items-center gap-4 shrink-0 shadow-[0_-15px_20px_-5px_rgba(0,0,0,0.05)] z-10 relative">
                                <div className="text-left w-1/2 sm:w-auto pl-2">
                                    <span className="block text-[10px] sm:text-xs text-gray-500 font-extrabold uppercase tracking-widest mb-0.5">Estimated Total</span>
                                    <span className="text-3xl sm:text-4xl font-black text-blue-900 tracking-tight">${totalPrice}</span>
                                </div>
                                <button
                                    form="booking-modal-form"
                                    type="submit"
                                    disabled={submitting}
                                    className="w-1/2 sm:w-auto bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-extrabold py-3.5 sm:py-4 px-4 sm:px-8 rounded-xl shadow-lg flex justify-center items-center gap-2 active:scale-95 transition-all text-base sm:text-lg"
                                >
                                    {submitting ? 'Processing...' : <>Book Now <ArrowRightCircle size={20} className="hidden sm:block" aria-hidden="true" /></>}
                                </button>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
});

BookingModal.displayName = 'BookingModal';
export default BookingModal;