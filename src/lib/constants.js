export const PRICING = {
  packages: [
    { id: '1b1b', label: '1 Bedroom, 1 Bathroom', price: 125, beds: 1 },
    { id: '2b1b', label: '2 Bedrooms, 1 Bathroom', price: 140, beds: 2 },
    { id: '3b2b', label: '3 Bedrooms, 2 Bathrooms', price: 180, beds: 3 },
    { id: '4b2b', label: '4 Bedrooms, 2 Bathrooms', price: 240, beds: 4 },
    { id: '5b2b', label: '5 Bedrooms, 2 Bathrooms', price: 270, beds: 5 },
    { id: '5b3b', label: '5 Bedrooms, 3 Bathrooms', price: 300, beds: 5 },
    { id: '6b3b', label: '6 Bedrooms, 3 Bathrooms', price: 310, beds: 6 },
    { id: '6b4b', label: '6 Bedrooms, 4 Bathrooms', price: 360, beds: 6 },
    { id: '7b4b', label: '7 Bedrooms, 4 Bathrooms', price: 400, beds: 7 },
    { id: '8b5b', label: '8 Bedrooms, 5 Bathrooms', price: 480, beds: 8 },
    { id: '8b6b', label: '8 Bedrooms, 6 Bathrooms', price: 500, beds: 8 },
  ],
  addons: [
    { id: 'oven', label: 'Inside Oven', price: 45, type: 'checkbox' },
    { id: 'rangehood', label: 'Rangehood', price: 30, type: 'checkbox' },
    { id: 'fridge', label: 'Inside Fridge', price: 50, type: 'checkbox' },
    { id: 'cupboards', label: 'Inside Cupboards (Must be Empty)', price: 30, type: 'checkbox' },
    { id: 'garage', label: 'Garage Sweep & Tidy', price: 25, type: 'checkbox' },
    { id: 'sheets', label: 'Change Bed Sheets (per bed)', price: 8, type: 'counter' },
    { id: 'blind_roller', label: 'Roller/Plantation Blinds (per blind)', price: 10, type: 'counter' },
    { id: 'blind_venetian', label: 'Venetian/Timber Blinds (per blind)', price: 20, type: 'counter' },
    { id: 'carpet', label: 'Carpet Steam Clean (per room)', price: 50, type: 'counter' },
  ],
  walls: [
    { id: 'none', label: 'No Wall Cleaning', price: 0 },
    { id: '30m', label: 'Spot Clean Walls (30 Mins)', price: 30 },
    { id: '1h', label: 'Spot Clean Walls (1 Hour)', price: 60 },
    { id: '2h', label: 'Spot Clean Walls (2 Hours)', price: 120 },
    { id: '3h', label: 'Spot Clean Walls (3 Hours)', price: 180 },
  ],
  balcony: [
    { id: 'none', label: 'No Balcony / Patio', price: 0 },
    { id: 'small', label: 'Small (up to 12 m²)', price: 30 },
    { id: 'large', label: 'Large (above 12 m²)', price: 60 },
  ],
  windows: {
    small: 50,   // 1-3 Bedrooms
    medium: 100, // 4-6 Bedrooms
    large: 160   // 7-9 Bedrooms
  }
};

export const defaultContent = {
  phone: "0420912121",
  email: "sparkntidy26@gmail.com",
  address: "2 Walker St, Rhodes NSW 2138",
  whatsappNumber: "0420912121",
  notificationEmail: "mosarafwebsite99@gmail.com",
  logoType: "text",
  logoText: "SparkNtidy",
  logoImage: "",
  footerText: "Professional cleaning services across Sydney, Melbourne, and Canberra. We are committed to making your home spotless with our vetted professionals.",
  copyrightText: "© 2026 SparkNtidy All Rights Reserved.",
  contactTitle: "Contact Us",
  contactSubtitle: "We are here to help 7 days a week",
  contactHeading: "We'd Love to Hear From You",
  contactSubHeading: "Get In Touch",
  socialLinks: [ { platform: "Facebook", url: "#" }, { platform: "Instagram", url: "#" } ],
  showOffer: true,
  offerText: "✨ SPRING SPECIAL: Save $30 on your first End-of-Lease or Deep Clean! Use Code: SPARK30",
  offerColor: "bg-slate-900",
  heroImage: "https://i.ibb.co.com/Lhq13XWb/sparkntidy-professional-cleaning-service-sydney.jpg",
  aboutImage: "https://i.ibb.co.com/wNsV5FLn/sparkntidy-trusted-cleaning-team-australia.jpg",
  ctaImage: "https://i.ibb.co.com/whPqzg04/sparkntidy-luxury-cleaning-cta-background-2.jpg",
  heroTitle: "The Ultimate Standard in Australian Home & Office Cleaning.",
  heroSubtitle: "Transform your living space with Sydney's most trusted premium cleaning professionals. We deliver a hospital-grade, clinical clean backed by our 100% Satisfaction and Bond-Back Guarantees. Fully insured, strictly police-checked, and ready to restore your home's brilliance. Get your instant quote and book online in under 60 seconds.",
  pricingRegular: "149",
  pricingBond: "349",
  aboutTitle: "We Don't Just Clean Homes. We Restore Your Time & Peace of Mind.",
  aboutText: "SparkNtidy was founded in Sydney with a single, uncompromising mission: to bring absolute transparency, elite reliability, and clinical excellence to the Australian residential cleaning industry. We recognized that homeowners and renters were frustrated with services that over-promised, under-delivered, and lacked the meticulous attention to detail required by modern real estate standards.\n" +
      "\n" +
      "Today, we are proud to serve thousands of properties across Sydney, Melbourne, and Canberra. Our difference lies in our people and our process. Every member of the SparkNtidy team undergoes rigorous background checks, extensive interviews, and weeks of training in our signature 'Clinical-Clean' methodology. We don't just wipe surfaces; we restore them.\n" +
      "\n" +
      "We treat your sanctuary with the utmost respect it deserves, utilizing premium, hospital-grade, and eco-friendly products that are tough on grime but completely safe for your family and pets. When you book with SparkNtidy, you aren't just hiring a cleaner—you are investing in a healthier home and reclaiming your valuable weekends.",
  services: [
    { title: "End of Lease Cleaning", image: "https://i.ibb.co.com/TqvKSdM0/end-of-lease-cleaning-bond-clean-sydney.jpg", desc: "Moving is stressful enough without worrying about your landlord's final inspection. Our signature End of Lease service includes a rigorous 54-point agency-approved checklist designed specifically to secure your full deposit. We deep-clean ovens, degrease rangehoods, sanitize bathrooms, and scrub skirting boards. Backed by our ironclad 72-Hour Bond Back Guarantee—if the agent finds an issue, we return and fix it for free.", price: "From $330" },

    { title: "Regular Maintenance Cleaning", image: "https://i.ibb.co.com/Z1TF2560/regular-house-cleaning-service-melbourne.jpg", desc: "Reclaim your weekends and step into a consistently pristine home. Whether you need us weekly or fortnightly, our reliable maintenance service keeps your living spaces fresh, sanitized, and inviting. We handle the repetitive chores—thorough vacuuming, hard floor mopping, kitchen surface sanitization, and bathroom detailing—so you can spend your free time doing what you actually love. No lock-in contracts, just brilliant results.", price: "From $140" },


    { title: "Deep Cleaning", image: "[https://images.unsplash.com/photo-1581578731117-10d52143b0e8?w=800](https://images.unsplash.com/photo-1581578731117-10d52143b0e8?w=800)", desc: "Thorough detailed cleaning for homes not cleaned in 30+ days. We scrub every corner.", price: "Custom Quote" },
    { title: "Carpet Steam Cleaning", image: "[https://images.unsplash.com/photo-1558317374-a354d5f6d4da?w=800](https://images.unsplash.com/photo-1558317374-a354d5f6d4da?w=800)", desc: "Professional steam extraction to remove deep-seated stains.", price: "Per Room" },
    { title: "Move In / Move Out", image: "[https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800](https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800)", desc: "Start fresh in your new home with a sanitised space.", price: "Custom Quote" },
    { title: "Office Cleaning", image: "[https://images.unsplash.com/photo-1497366216548-37526070297c?w=800](https://images.unsplash.com/photo-1497366216548-37526070297c?w=800)", desc: "Commercial cleaning for productive workspaces.", price: "Custom Quote" }
  ],
  testimonials: [
    { name: "Sarah Jenkins", role: "Homeowner", image: "[https://randomuser.me/api/portraits/women/44.jpg](https://randomuser.me/api/portraits/women/44.jpg)", text: "The team was fantastic! Got my full bond back without any hassle. Highly recommended.", rating: 5 },
    { name: "Mike Ross", role: "Property Manager", image: "[https://randomuser.me/api/portraits/men/32.jpg](https://randomuser.me/api/portraits/men/32.jpg)", text: "We use SparkNtidy for all our rental properties. Reliable and thorough.", rating: 5 },
    { name: "Emily Chen", role: "Regular Client", image: "[https://randomuser.me/api/portraits/women/68.jpg](https://randomuser.me/api/portraits/women/68.jpg)", text: "I love coming home to a sparkling clean house every Tuesday.", rating: 5 }
  ],
  gallery: [
    { title: "Bond Clean Kitchen", before: "[https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80](https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80)", after: "[https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80](https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80)" },
    { title: "Lounge Makeover", before: "[https://images.unsplash.com/photo-1581578731117-10d52143b0e8?auto=format&fit=crop&w=600&q=80](https://images.unsplash.com/photo-1581578731117-10d52143b0e8?auto=format&fit=crop&w=600&q=80)", after: "[https://images.unsplash.com/photo-1581578731117-10d52143b0e8?auto=format&fit=crop&w=600&q=80](https://images.unsplash.com/photo-1581578731117-10d52143b0e8?auto=format&fit=crop&w=600&q=80)" }
  ],
  faqs: [
    { q: "Do you bring your own equipment?", a: "Yes, we bring all necessary cleaning equipment and eco-friendly supplies." },
    { q: "What is your Bond Back Guarantee?", a: "If your agent is not satisfied, we return to fix it for free within 72 hours." },
    { q: "How do I pay?", a: "We accept credit cards and bank transfers after the job is done." }
  ],
  trustedLogos: [
    { name: "Ray White", icon: "Building", image: "" },
    { name: "McGrath", icon: "Award", image: "" },
    { name: "LJ Hooker", icon: "Briefcase", image: "" },
    { name: "Meriton", icon: "Building", image: "" },
    { name: "Century 21", icon: "Award", image: "" },
    { name: "Domain", icon: "Briefcase", image: "" }
  ]
};

export const smoothEase = [0.22, 1, 0.36, 1];
export const fadeInUp = { hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0, transition: { duration: 1.0, ease: smoothEase } } };
export const fadeInRight = { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0, transition: { duration: 1.2, ease: smoothEase } } };
export const fadeInLeft = { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0, transition: { duration: 1.2, ease: smoothEase } } };
export const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.2 } } };