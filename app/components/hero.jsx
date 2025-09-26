'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './Nav';
import { Menu, X, Code, Briefcase, Mail, Home, User, ChevronRight, BookOpen } from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: {
            type: "spring",
            stiffness: 120
        }
    }
};

const floatingVariant = {
    animate: {
        y: [0, -10, 0],
        transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

// Hero Section Component
const HeroSection = () => {
    return (
        <section id="hero" className="relative bg-gray-900 text-white min-h-screen flex items-center justify-center overflow-hidden">
          <Navbar />
            <div className="absolute inset-0 z-0">
                {/* LCP Optimized Image */}
                <img
                    src="/hero.webp"
                    alt="Hero background"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-emerald-900/80"></div>
            </div>
            
            <motion.div
                className="max-w-4xl mx-auto px-4 z-10 text-center"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div
                    className="mb-8"
                    variants={floatingVariant}
                    animate="animate"
                >
                    <motion.div 
                        className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center mb-6 border-4 border-emerald-500/20 shadow-lg translate-y-18"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                    >
                        <Code size={48} className="text-white" />
                    </motion.div>
                </motion.div>
                
                {/* 💡 LCP Optimized: No motion on these core text elements
                  This ensures they load instantly, regardless of JS.
                */}
                <h1
                    className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 mt-20 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-500"
                >
                    Hi, I'm Al Amin
                </h1>
                <p
                    className="text-xl md:text-3xl font-medium text-emerald-100 mb-6"
                >
                    Frontend Developer <span className="mx-3 text-emerald-400">|</span> Next.js Specialist
                </p>
                
                {/* 💡 This paragraph is not a core LCP element but still benefits from instant rendering.
                */}
<p
    className="text-lg md:text-xl text-emerald-100/90 max-w-2xl mx-auto mb-8"
>  
    I build high-quality, Fast-modern all device  responsive  websites and web applications using Next.js and Tailwind css and other powerfull frame works.
</p>

<motion.div
    className="flex flex-col sm:flex-row justify-center gap-4"
    variants={itemVariants}
>
                    <motion.button
                        onClick={() => {
                            const contactSection = document.getElementById('contact');
                            if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white rounded-full font-semibold transition-colors relative overflow-hidden flex items-center justify-center"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="Hire me for a project"
                    >
                        <Mail size={18} className="mr-2" />
                        <span className="relative z-10">Hire Me</span>
                        <motion.span 
                            className="absolute inset-0 bg-emerald-700 rounded-full"
                            initial={{ scale: 0 }}
                            whileHover={{ scale: 1 }}
                            transition={{ duration: 0.4 }}
                        />
                    </motion.button>
                    
                    <motion.button
                        onClick={() => {
                            const projectsSection = document.getElementById('projects');
                            if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-8 py-3 bg-transparent border-2 border-emerald-500 text-emerald-300 rounded-full font-semibold hover:text-white transition-colors relative overflow-hidden flex items-center justify-center"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="View my portfolio work"
                    >
                        <Briefcase size={18} className="mr-2" />
                        <span className="relative z-10">View My Work</span>
                        <motion.span 
                            className="absolute inset-0 bg-emerald-600 rounded-full"
                            initial={{ scale: 0 }}
                            whileHover={{ scale: 1 }}
                            transition={{ duration: 0.4 }}
                        />
                    </motion.button>
                </motion.div>
                
                <motion.div 
                    className="mt-16"
                    variants={floatingVariant}
                    animate="animate"
                >
                    <motion.div
                        onClick={() => {
                            const aboutSection = document.getElementById('about');
                            if (aboutSection) aboutSection.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="flex flex-col items-center text-emerald-300 cursor-pointer"
                        aria-label="Scroll to about section"
                    >
                        <span className="mb-2 text-sm">Scroll Down</span>
                        <div className="w-8 h-12 border-2 border-emerald-500 rounded-full flex justify-center p-1">
                            <motion.div
                                className="w-2 h-2 bg-emerald-400 rounded-full"
                                animate={{ y: [0, 16, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default HeroSection;
