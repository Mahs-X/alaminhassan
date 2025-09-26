'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Code, Briefcase, Sparkle, Mail, Home, User, ChevronRight, BookOpen } from 'lucide-react';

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

const textVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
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

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'contact', 'skills', 'why-choose-me'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };
  
  const navItems = [
    { id: 'hero', label: 'Home', icon: <Home size={18} /> },
    { id: 'about', label: 'About', icon: <User size={18} /> },
        { id: 'skills', label: 'Skill', icon: <BookOpen size={18} /> },
        { id: 'why-choose-me', label: 'Why Chose me?', icon: <Sparkle size={18} /> },

    { id: 'projects', label: 'Projects', icon: <Briefcase size={18} /> },
    { id: 'contact', label: 'Contact', icon: <Mail size={18} /> }
  ];
  
  return (
    <nav className="fixed top-0 w-full bg-gray-900/90 backdrop-blur-md z-50 border-b border-emerald-800">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-500 flex items-center"
            onClick={() => scrollToSection('hero')}
            aria-label="Go to homepage"
          >
            <Code className="mr-2" size={22} />
            Al Amin
          </motion.button>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-2">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                className={`relative px-4 py-2 overflow-hidden flex items-center ${activeSection === item.id ? 'text-emerald-400' : 'text-gray-300'}`}
                onClick={() => scrollToSection(item.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={`Navigate to ${item.label} section`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
                {activeSection === item.id && (
                  <motion.span
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-500"
                    layoutId="navbar-underline"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <motion.span 
                  className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-green-500/10 rounded-lg"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            ))}
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden text-gray-300 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4 bg-gray-900 rounded-lg mt-2"
          >
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  className={`px-4 py-3 text-left rounded-lg flex items-center ${activeSection === item.id ? 'bg-emerald-900/50 text-emerald-300' : 'text-gray-300'}`}
                  onClick={() => scrollToSection(item.id)}
                  whileHover={{ x: 5 }}
                  aria-label={`Navigate to ${item.label} section`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                  <ChevronRight size={16} className="ml-auto" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );

};

export default Navbar;  