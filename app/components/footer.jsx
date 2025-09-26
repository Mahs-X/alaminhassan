'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Mail, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer 
      className="relative bg-gradient-to-br from-gray-900 to-emerald-950 border-t border-emerald-800/30"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 to-green-400/10"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            {/* Brand Section */}
            <motion.div 
              className="text-center md:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-500 mb-2">
                Al Amin
              </h3>
              <p className="text-emerald-200 text-sm">
                Frontend Developer & Next.js Specialist
              </p>
              <p className="text-gray-400 text-xs mt-1">
                Crafting digital experiences with passion and precision
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              className="flex justify-center space-x-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <motion.a
                href="#"
                className="p-3 bg-emerald-900/50 rounded-full text-emerald-300 border border-emerald-700/30 hover:bg-emerald-800/50 hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label="LinkedIn profile"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                href="#"
                className="p-3 bg-emerald-900/50 rounded-full text-emerald-300 border border-emerald-700/30 hover:bg-emerald-800/50 hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Twitter profile"
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                href="mailto:alamin@example.com"
                className="p-3 bg-emerald-900/50 rounded-full text-emerald-300 border border-emerald-700/30 hover:bg-emerald-800/50 hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Send email"
              >
                <Mail size={20} />
              </motion.a>
            </motion.div>

            {/* Back to Top */}
            <motion.div 
              className="text-center md:text-right"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-900/50 text-emerald-300 rounded-full border border-emerald-700/30 hover:bg-emerald-800/50 hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Scroll to top"
              >
                <ArrowUp size={16} />
                <span className="text-sm">Back to Top</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div 
            className="flex justify-center mt-8 space-x-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-emerald-300 hover:text-white text-sm transition-colors duration-300"
                whileHover={{ y: -1 }}
                aria-label={`Navigate to ${item} section`}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-emerald-800/30 py-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center text-emerald-200 text-sm">
              <span>Made with</span>
              <motion.div
                whileHover={{ scale: 1.2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Heart size={16} className="mx-2 text-red-400 fill-red-400" />
              </motion.div>
              <span>by Al Amin © 2025</span>
            </div>
            
            <div className="text-gray-400 text-xs text-center md:text-right">
              <p>Built with Next.js, TailwindCSS & Framer Motion</p>
              <p className="mt-1">Optimized for performance and accessibility</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Action Button for Mobile */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 md:hidden p-3 bg-emerald-600 text-white rounded-full shadow-lg hover:bg-emerald-500 transition-all duration-300 z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Scroll to top"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        <ArrowUp size={20} />
      </motion.button>
    </motion.footer>
  );
};

export default Footer;