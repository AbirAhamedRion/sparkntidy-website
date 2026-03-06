
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { fadeInUp } from '../../lib/constants';

export const Spinner = () => (
  <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-br from-white to-blue-50 fixed inset-0 z-[200]">
    <div className="relative flex justify-center items-center mb-8">
        <motion.div className="absolute w-32 h-32 bg-blue-100 rounded-full opacity-20" animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0, 0.2] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full shadow-lg" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
        <motion.div className="absolute text-blue-600" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}><Sparkles size={24} className="fill-current" /></motion.div>
    </div>
    <h3 className="text-blue-900 font-extrabold text-xl tracking-tighter mb-2">SparkNtidy</h3>
  </div>
);

export const SectionHeading = ({ subtitle, title, align = 'center' }) => (
  <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={fadeInUp}
    className={`mb-20 ${align === 'center' ? 'text-center' : 'text-left'}`}
  >
    <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">{subtitle}</h2>
    <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">{title}</h3>
    <div className={`h-1.5 w-24 bg-yellow-400 mt-6 rounded-full ${align === 'center' ? 'mx-auto' : ''}`}></div>
  </motion.div>
);
