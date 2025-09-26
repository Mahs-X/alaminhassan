'use client'; 

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  TrendingUp, 
  Sparkles, 
  Clock, 
  Award, 
  LifeBuoy,
  Rocket,
  Target,
  CheckCircle,
  Star,
  Shield,
  Heart
} from 'lucide-react';

// Animation Variants for smooth entry
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            duration: 0.6
        }
    }
};

// Feature Card Component
const FeatureCard = ({ icon: Icon, title, description, index }) => {
    return (
        <motion.div 
            className="group relative bg-gray-800/70 p-6 rounded-2xl border border-emerald-800/30 shadow-lg backdrop-blur-sm hover:border-emerald-500 transition-all duration-300 overflow-hidden"
            variants={itemVariants}
            whileHover={{ 
                y: -8, 
                scale: 1.02,
                transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.98 }}
        >
            {/* Gradient Border Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Animated Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/0 via-emerald-800/5 to-green-900/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            
            <div className="relative z-10">
                <div className="flex items-center mb-4">
                    <div className="relative">
                        <div className="absolute inset-0 bg-emerald-500/20 rounded-xl blur-sm group-hover:blur-md transition-all duration-300"></div>
                        <Icon size={32} className="relative text-emerald-400 p-1.5 bg-emerald-900/50 rounded-xl border border-emerald-700/30" />
                    </div>
                    <div className="ml-4">
                        <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
                        <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <Star 
                                    key={i} 
                                    size={12} 
                                    className={`${i < 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'} mr-1`} 
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <p className="text-gray-300 text-base leading-relaxed">{description}</p>
                
                {/* Key Benefit Highlight */}
                <div className="mt-4 flex items-center text-sm text-emerald-300">
                    <CheckCircle size={16} className="mr-2" />
                    <span className="font-medium">Key Benefit: {getKeyBenefit(title)}</span>
                </div>
            </div>
        </motion.div>
    );
};

// Helper function to extract key benefits
const getKeyBenefit = (title) => {
    const benefits = {
        "Blazing Fast Performance": "Higher conversions & better SEO",
        "Next-Level UX/UI Mastery": "Increased user engagement",
        "Strategic SEO & High Ranking": "More organic traffic",
        "Rapid Delivery Guarantee": "Faster time to market",
        "100% Satisfaction Until Complete": "Risk-free investment",
        "Dedicated Post-Delivery Support": "Long-term partnership"
    };
    return benefits[title] || "Competitive advantage";
};

// Main Component: Why Choose My Service Section
const WhyChooseMeSection = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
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

    const features = [
        {
            icon: Zap,
            title: "Blazing Fast Performance",
            description: "Guaranteed load times under 1.6s on 4G and under 4s on 3G. This ensures minimal bounce rates and exceptional accessibility.",
            stat: "1.6s Load Time"
        },
        {
            icon: Sparkles,
            title: "Next-Level UX/UI Mastery",
            description: "Designs strictly adhere to all UX/UI laws. We use smooth, purposeful animations that elevate user experience to the next level.",
            stat: "100% UX Laws"
        },
        {
            icon: TrendingUp,
            title: "Strategic SEO & High Ranking",
            description: "We perform Niche, Competitor Comparison, and Market Research to ensure your website is SEO-optimized for high Google rank.",
            stat: "Top Rankings"
        },
        {
            icon: Clock,
            title: "Rapid Delivery Guarantee",
            description: "We aim for 1-day delivery for standard projects, and maximum 3 days for complex, feature-heavy web applications.",
            stat: "1-3 Days"
        },
        {
            icon: Award,
            title: "100% Satisfaction Until Complete",
            description: "Work continues until client confirms complete satisfaction. Your final approval is the only measure of project completion.",
            stat: "100% Satisfaction"
        },
        {
            icon: LifeBuoy,
            title: "Dedicated Post-Delivery Support",
            description: "We provide ongoing assistance and are happy to perform minor editing or offer technical help even after project delivery.",
            stat: "Lifetime Support"
        },
    ];

    return (
        <section 
            id="why-choose-me" 
            ref={sectionRef}
            className="relative overflow-hidden py-20 bg-gradient-to-br from-gray-900 to-emerald-950 min-h-screen flex items-center"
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

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                {/* Header Section */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="inline-flex items-center justify-center px-4 py-2 bg-emerald-900/30 rounded-full border border-emerald-700/30 mb-6"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, type: "spring" }}
                    >
                        <Rocket size={20} className="text-emerald-400 mr-2" />
                        <span className="text-emerald-300 font-medium">Why Choose Excellence</span>
                    </motion.div>

                    <motion.h2
                        className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-center mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-600">
                            The Ultimate Choice for
                        </span>
                        <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-500">
                            Digital Success
                        </span>
                    </motion.h2>

                    <motion.p
                        className="text-lg md:text-xl text-emerald-200 max-w-4xl mx-auto leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        A commitment to <span className="text-emerald-400 font-semibold">unparalleled speed</span>, 
                        strategic design, and <span className="text-emerald-400 font-semibold">long-term partnership</span> 
                        makes my service the definitive choice for your digital success. 
                        Every project is built with precision and passion.
                    </motion.p>
                </motion.div>
                
                {/* Features Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {features.map((feature, index) => (
                        <FeatureCard 
                            key={index} 
                            icon={feature.icon} 
                            title={feature.title} 
                            description={feature.description}
                            index={index}
                        />
                    ))}
                </motion.div>

                {/* Conversion Section */}
                <motion.div 
                    className="text-center mt-16 bg-gradient-to-r from-emerald-900/30 to-green-900/30 rounded-2xl p-8 border border-emerald-800/30"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <div className="flex items-center justify-center mb-4">
                        <Shield className="text-emerald-400 mr-3" size={24} />
                        <h3 className="text-2xl font-bold text-white">Ready to Transform Your Digital Presence?</h3>
                    </div>
                    <p className="text-emerald-200 mb-6 max-w-2xl mx-auto">
                        Let's discuss how we can achieve outstanding results together. 
                        Your satisfaction is guaranteed, and your success is my priority.
                    </p>
                    <motion.button
                        onClick={() => {
                            const contactSection = document.getElementById('contact');
                            if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-full font-semibold hover:from-emerald-500 hover:to-green-500 transition-all transform hover:scale-105 flex items-center mx-auto"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="Start your project today"
                    >
                        <Heart className="mr-2" size={20} />
                        Start Your Project Today
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default WhyChooseMeSection;