import React, { memo } from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Youtube, Globe } from 'lucide-react';

// Performance: Extract static object outside the component to prevent memory recreation
const SocialIconMap = {
    "Facebook": Facebook,
    "Instagram": Instagram,
    "Twitter": Twitter,
    "Linkedin": Linkedin,
    "Youtube": Youtube
};

// Performance: Wrapped in memo to prevent unnecessary re-renders
const Footer = memo(({ content, navigate }) => {
    const socialLinks = content.socialLinks || [];

    return (
        <footer className="bg-slate-950 text-slate-300 pt-32 pb-16 border-t border-slate-900">
            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-16 mb-20">
                <div>
                    {content.logoType === 'image' && content.logoImage ? (
                        // FIXED: Increased tailwind height constraints to h-16 (mobile) and h-24 (desktop)
                        <img
                            src={content.logoImage}
                            alt="Company Logo"
                            loading="lazy"
                            decoding="async"
                            className="h-16 sm:h-24 w-auto max-w-[200px] sm:max-w-[280px] object-contain mb-6 sm:mb-8"
                        />
                    ) : (
                        <h3 className="text-3xl font-extrabold text-white mb-8 tracking-tighter whitespace-pre-line">
                            {content.logoText || "CALL THE\nCLEANERS"}
                        </h3>
                    )}
                    <p className="text-slate-400 text-base mb-8 leading-relaxed">
                        {content.footerText || "Professional cleaning services across Sydney, Melbourne, and Canberra."}
                    </p>
                    <div className="flex gap-4">
                        {socialLinks.map((link, i) => {
                            const Icon = SocialIconMap[link.platform] || Globe;
                            return (
                                <a
                                    key={i}
                                    href={link.url}
                                    target="_blank"
                                    // Best Practice: Added noopener
                                    rel="noopener noreferrer"
                                    // Accessibility: Added aria-label since the link only contains an icon
                                    aria-label={`Visit our ${link.platform} page`}
                                    className="text-gray-400 hover:text-white transition transform hover:scale-110"
                                >
                                    <Icon size={24} aria-hidden="true" />
                                </a>
                            );
                        })}
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-white text-xl mb-8">Contact Us</h4>
                    <ul className="space-y-6 text-base">
                        <li className="flex items-center gap-4">
                            <Phone size={20} className="text-blue-500" aria-hidden="true" /> {content.phone}
                        </li>
                        <li className="flex items-center gap-4">
                            <Mail size={20} className="text-blue-500" aria-hidden="true" /> {content.email}
                        </li>
                        <li className="flex items-center gap-4">
                            <MapPin size={20} className="text-blue-500" aria-hidden="true" /> {content.address}
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white text-xl mb-8">Our Services</h4>
                    <ul className="space-y-4 text-base">
                        {(content.services || []).map((s, i) => (
                            <li
                                key={i}
                                className="hover:text-blue-400 cursor-pointer transition flex items-center gap-3 group"
                                onClick={() => { navigate('services'); window.scrollTo({ top: 0, behavior: 'instant' }); }}
                                // Accessibility: Make interactive li elements keyboard navigable
                                role="link"
                                tabIndex={0}
                                onKeyDown={(e) => { if (e.key === 'Enter') { navigate('services'); window.scrollTo({ top: 0, behavior: 'instant' }); } }}
                            >
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover:scale-150 transition-transform" aria-hidden="true"></span>
                                {s.title}
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white text-xl mb-8">Quick Links</h4>
                    <ul className="space-y-4 text-base">
                        {['home', 'about', 'services', 'contact'].map(link => (
                            <li
                                key={link}
                                onClick={() => { navigate(link); window.scrollTo({ top: 0, behavior: 'instant' }); }}
                                className="cursor-pointer hover:text-white transition capitalize"
                                // Accessibility: Make interactive li elements keyboard navigable
                                role="link"
                                tabIndex={0}
                                onKeyDown={(e) => { if (e.key === 'Enter') { navigate(link); window.scrollTo({ top: 0, behavior: 'instant' }); } }}
                            >
                                {link}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="border-t border-slate-900 text-center pt-10 text-slate-600 text-sm">
                {content.copyrightText || `© ${new Date().getFullYear()} Call The Cleaners. All Rights Reserved.`}
            </div>
        </footer>
    );
});

Footer.displayName = 'Footer';
export default Footer;