'use client';
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Instagram, Twitter, Send, MessageCircle, XCircle, CheckCircle } from 'lucide-react';

// Animation variants for the container and its children
const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: "easeOut",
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
            duration: 0.6,
            ease: "easeOut"
        }
    }
};

const ContactSection = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [notification, setNotification] = useState(null);

    const sectionRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (sectionRef.current) {
                const rect = sectionRef.current.getBoundingClientRect();
                setMousePosition({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top
                });
            }
        };

        const sectionElement = sectionRef.current;
        if (sectionElement) {
            sectionElement.addEventListener('mousemove', handleMouseMove);
        }

        return () => {
            if (sectionElement) {
                sectionElement.removeEventListener('mousemove', handleMouseMove);
            }
        };
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const formspreeUrl = "https://formspree.io/f/xeorowpq"; 
        const form = e.target;
        
        try {
            const response = await fetch(formspreeUrl, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setNotification({ type: 'success', message: 'Your message has been successfully received!' });
                setFormData({ name: '', email: '', message: '' }); 
                // শুধুমাত্র সফল হলে টাইমার শুরু করুন
                setTimeout(() => {
                    setNotification(null);
                }, 5000);
            } else {
                setNotification({ type: 'error', message: 'We are having problem please connect with me 9in instagram or LinkedIn।' });
                // শুধুমাত্র ব্যর্থ হলে টাইমার শুরু করুন
                setTimeout(() => {
                    setNotification(null);
                }, 5000);
            }
        } catch (error) {
            setNotification({ type: 'error', message: 'Network erorr।' });
            // শুধুমাত্র ত্রুটি হলে টাইমার শুরু করুন
            setTimeout(() => {
                setNotification(null);
            }, 5000);
        }
    };

    return (
        <motion.section
            id="contact"
            ref={sectionRef}
            className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-emerald-950 py-16 px-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
        >
            {/* Interactive blur effect that follows cursor */}
            <div 
                className="absolute hidden md:block pointer-events-none z-0 transition-all duration-200"
                style={{
                    left: `${mousePosition.x}px`,
                    top: `${mousePosition.y}px`,
                    transform: 'translate(-50%, -50%)',
                    width: '300px',
                    height: '300px',
                    background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
                    filter: 'blur(20px)',
                    opacity: 0.7
                }}
            />

            <div className="container mx-auto relative z-10">
                <motion.h2 
                    className="text-4xl font-bold text-center mb-4 relative pb-4"
                    variants={itemVariants}
                >
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-500">
                        Contact
                    </span>
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-emerald-500 rounded-full"></span>
                </motion.h2>

                <motion.p 
                    className="text-xl text-center mb-12 text-emerald-200 max-w-2xl mx-auto"
                    variants={itemVariants}
                >
                   Let's work to gather to create something amazing! Feel free to reach out for collaborations, project inquiries, or just to say hello.
                </motion.p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Form */}
                    <motion.div 
                        className="bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-emerald-800/30"
                        variants={itemVariants}
                    >
                        <h3 className="text-2xl font-semibold mb-6 text-white flex items-center">
                            <MessageCircle className="mr-3 text-emerald-400" size={24} />
                          Send Me A Message
                        </h3>

                        {/* Custom Notification */}
                        {notification && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className={`mb-6 flex items-center gap-2 rounded-lg px-4 py-3 font-semibold ${
                                    notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'
                                } text-white`}
                            >
                                {notification.type === 'success' ? (
                                    <CheckCircle size={20} />
                                ) : (
                                    <XCircle size={20} />
                                )}
                                <span>{notification.message}</span>
                            </motion.div>
                        )}
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-emerald-300 mb-2">
                                    Your name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-800/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                                    placeholder="Your full name"
                                    aria-required="true"
                                />
                            </div>
                            
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-emerald-300 mb-2">
                                  Email address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-800/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                                    placeholder="Your email address"
                                    aria-required="true"
                                />
                            </div>
                            
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-emerald-300 mb-2">
                                   Type here your message.....
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    rows="5"
                                    className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-800/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                                    placeholder="How can I help you?"
                                    aria-required="true"
                                ></textarea>
                            </div>
                            
                            <motion.button
                                type="submit"
                                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-lg font-semibold hover:from-emerald-500 hover:to-green-500 transition-all transform hover:scale-105"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                aria-label="Send message"
                            >
                                <Send size={18} />
                               Send Message
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Contact Information */}
                    <motion.div 
                        className="space-y-8"
                        variants={itemVariants}
                    >
                        <div className="bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-emerald-800/30">
                            <h3 className="text-2xl font-semibold mb-6 text-white">Contact address</h3>
                            
                            <motion.a
                                href="pch.cosmo1@gmail.com"
                                className="flex items-center justify-center gap-3 px-6 py-4 bg-emerald-900/50 text-emerald-300 rounded-xl border border-emerald-800/30 hover:bg-emerald-800/50 hover:text-white transition-all mb-6"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                aria-label="Email Al Amin"
                            >
                                <Mail size={24} className="text-emerald-400" />
                                <span className="text-lg">alamin@example.com</span>
                            </motion.a>
                            
                            <p className="text-emerald-200 text-center mb-8">
                                Feel free to connect with me on social media or send me an email. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                            </p>
                            <div className="flex justify-center space-x-6">
                                <motion.a
                                    href="https://www.linkedin.com/in/alaminassan/"
                                    className="p-3 bg-emerald-900/50 rounded-full text-emerald-300 border border-emerald-800/30 hover:bg-emerald-800/50 hover:text-white transition-all"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    aria-label="LinkedIn profile"
                                >
                                    <Linkedin size={24} />
                                </motion.a>
                                <motion.a
                                    href="#"
                                    className="p-3 bg-emerald-900/50 rounded-full text-emerald-300 border border-emerald-800/30 hover:bg-emerald-800/50 hover:text-white transition-all"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    aria-label="Twitter profile"
                                >
                                    <Twitter size={24} />
                                </motion.a>
                                <motion.a
                                    href="https://www.instagram.com/alaminhassan_x/"
                                    className="p-3 bg-emerald-900/50 rounded-full text-emerald-300 border border-emerald-800/30 hover:bg-emerald-800/50 hover:text-white transition-all"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    aria-label="Email"
                                >
                                    <Instagram size={24} />
                                </motion.a>
                            </div>
                        </div>
                        
                        <div className="bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-emerald-800/30">
                            <h4 className="text-lg font-semibold mb-4 text-emerald-300">Why work with me?</h4>
                            <ul className="space-y-3 text-emerald-200">
                                <li className="flex items-start">
                                    <span className="text-emerald-400 mr-2">✓</span>
                                 Fast Loading website within 3 seconds
                                </li>
                                <li className="flex items-start">
                                    <span className="text-emerald-400 mr-2">✓</span>
                                    Using powerful and modern tech stack
                                </li>
                                <li className="flex items-start">
                                    <span className="text-emerald-400 mr-2">✓</span>
                                    User Experience (UX) focused designs
                                </li>
                                <li className="flex items-start">
                                    <span className="text-emerald-400 mr-2">✓</span>
                                    Delivery more faster than expected
                                </li>

                                                                <li className="flex items-start">
                                    <span className="text-emerald-400 mr-2">✓</span>
                                    Researching on client's niche and competitors, designing based on that
                                </li>
                                <li className="flex items-start">
                                    <span className="text-emerald-400 mr-2">✓</span>
                                    24/7 Support and maintenance
                                
                                </li>
                                

                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};

export default ContactSection;
