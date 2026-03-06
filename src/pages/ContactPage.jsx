import React, { useState, memo } from 'react';
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, sanitizedAppId } from '../lib/firebase';
import { Phone, Mail, MapPin, CheckCircle, User, MessageSquare, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

// --- CONFIGURATION ---
const EMAILJS_SERVICE_ID = "service_zusaj69";
const EMAILJS_TEMPLATE_ID = "template_usc3ycz";
const EMAILJS_PUBLIC_KEY = "iI-Il8GP6gb533KFT";

// Performance: Wrapped in memo
const ContactPage = memo(({ content }) => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            // 1. Save to Database (Firestore)
            await addDoc(collection(db, 'artifacts', sanitizedAppId, 'public', 'data', 'messages'), {
                ...formData, createdAt: serverTimestamp(), status: 'New'
            });

            // 2. Send Email (EmailJS)
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                    reply_to: formData.email
                },
                EMAILJS_PUBLIC_KEY
            );

            setIsSuccess(true);
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error(error);
            alert("Error submitting form. Please try again.");
        }
        finally { setIsSubmitting(false); }
    };

    return (
        // SEO: Using semantic <main> tag
        <main className="bg-gray-50 min-h-screen overflow-x-hidden">
            {/* Hero Banner Area */}
            <div className="bg-blue-900 py-32 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('[https://www.transparenttextures.com/patterns/cubes.png](https://www.transparenttextures.com/patterns/cubes.png)')] opacity-10" aria-hidden="true"></div>
                <h1 className="text-5xl md:text-6xl font-extrabold relative z-10 tracking-tight">Contact Us</h1>
                <p className="text-blue-200 mt-4 text-xl relative z-10 font-light">We are here to help 7 days a week</p>
            </div>

            {/* Overlapping Contact Card Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-20 pb-24 relative z-20">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-5 border border-gray-100">

                    {/* Left Panel: Contact Information */}
                    <div className="lg:col-span-2 bg-slate-900 text-white p-8 sm:p-14 flex flex-col justify-between relative overflow-hidden">
                        {/* Decorative Background Blob */}
                        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-30" aria-hidden="true"></div>

                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
                            <p className="text-blue-200 mb-12 text-lg leading-relaxed">Fill up the form and our team will get back to you within 24 hours.</p>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4 group">
                                    <div className="bg-blue-800/50 p-3 rounded-xl group-hover:bg-blue-600 transition-colors duration-300">
                                        <Phone className="text-blue-300 group-hover:text-white transition-colors" size={24} aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-blue-400 uppercase font-bold mb-1 tracking-wider">Phone</p>
                                        <p className="text-lg font-medium">{content.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 group">
                                    <div className="bg-blue-800/50 p-3 rounded-xl group-hover:bg-blue-600 transition-colors duration-300">
                                        <Mail className="text-blue-300 group-hover:text-white transition-colors" size={24} aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs text-blue-400 uppercase font-bold mb-1 tracking-wider">Email</p>
                                        <p className="text-lg font-medium break-all">{content.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 group">
                                    <div className="bg-blue-800/50 p-3 rounded-xl group-hover:bg-blue-600 transition-colors duration-300">
                                        <MapPin className="text-blue-300 group-hover:text-white transition-colors" size={24} aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-blue-400 uppercase font-bold mb-1 tracking-wider">Head Office</p>
                                        <p className="text-lg font-medium leading-snug">{content.address}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel: The Form */}
                    <div className="lg:col-span-3 p-8 sm:p-14 bg-white">
                        {isSuccess ? (
                            <div className="h-full flex flex-col items-center justify-center text-center p-8 animate-in fade-in zoom-in duration-500">
                                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle size={48} className="text-green-600" aria-hidden="true" />
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                                <p className="text-gray-500 text-lg mb-8">Thank you for reaching out. We will contact you shortly.</p>
                                <button
                                    type="button"
                                    onClick={() => setIsSuccess(false)}
                                    className="px-8 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors"
                                >
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    {/* Accessibility: Linked label to input via htmlFor */}
                                    <label htmlFor="contact-name" className="block text-sm font-bold text-gray-700 mb-2 ml-1">Your Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} aria-hidden="true" />
                                        <input
                                            id="contact-name"
                                            required
                                            autoComplete="name"
                                            className="w-full pl-12 p-4 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-base"
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={e => setFormData({...formData, name: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="contact-email" className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} aria-hidden="true" />
                                        <input
                                            id="contact-email"
                                            required
                                            type="email"
                                            autoComplete="email"
                                            className="w-full pl-12 p-4 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-base"
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={e => setFormData({...formData, email: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="contact-message" className="block text-sm font-bold text-gray-700 mb-2 ml-1">Your Message</label>
                                    <div className="relative">
                                        <MessageSquare className="absolute left-4 top-5 text-gray-400" size={20} aria-hidden="true" />
                                        <textarea
                                            id="contact-message"
                                            required
                                            className="w-full pl-12 p-4 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all h-40 resize-none text-base"
                                            placeholder="How can we help?"
                                            value={formData.message}
                                            onChange={e => setFormData({...formData, message: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
                                >
                                    {isSubmitting ? 'Sending...' : <>Send Message <Send size={20} aria-hidden="true" /></>}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
});

ContactPage.displayName = 'ContactPage';
export default ContactPage;
