'use client';
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, Star, Clock, Zap, Users } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    name: 'FlowUps AI',
    image: '/flow.webp',
    techStack: ['Next.js', 'TailwindCSS', 'Framer Motion'],
    description: 'A responsive SaaS landing page built with Next.js and TailwindCSS. Features include smooth animations, mobile-first design, and SEO-friendly structure.',
    liveDemo: 'https://flow-ups-ai.vercel.app/',
    performance: '',
    rating: 4.9,
    completion: '2 Days'
  },
  {
    name: 'Real Estate Website',
    image: '/realestate.webp',
    techStack: ['React', 'Next.js', 'TailwindCSS', 'Framer Motion', 'Lucide React'],
    description: 'A modern real estate website showcasing property listings with advanced search and filtering options. Built with React and Next.js for optimal performance.',
    liveDemo: 'https://luxury-estate-pi.vercel.app/',
    performance: '1.4s Load Time',
    rating: 4.8,
    completion: '1 Days'
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6, 
      ease: 'easeOut' 
    } 
  },
};

const ProjectsSection = () => {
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

  return (
    <motion.section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-emerald-950 py-20 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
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
            <Zap size={20} className="text-emerald-400 mr-2" />
            <span className="text-emerald-300 font-medium">Portfolio Showcase</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-600">
              Projects That Deliver
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-500">
              Exceptional Results
            </span>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-emerald-200 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Each project showcases my commitment to <span className="text-emerald-400 font-semibold">blazing fast performance</span>, 
            stunning design, and <span className="text-emerald-400 font-semibold">exceptional user experience</span>. 
            Built with modern technologies and optimized for success.
          </motion.p>
        </motion.div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group relative bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-emerald-800/30 hover:border-emerald-500 transition-all duration-300"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Performance Badge */}
              <div className="absolute top-4 right-4 z-20">
                <div className="flex items-center bg-emerald-900/90 text-emerald-300 px-3 py-1 rounded-full text-sm font-medium border border-emerald-700/30">
                  <Zap size={14} className="mr-1" />
                  {project.performance}
                </div>
              </div>

              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={project.image} 
                  alt={`${project.name} - Modern web application showcasing best practices in performance and design`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaUMk6objMfBdTq9/NGqYq6kDlbdyfM9fEAt9UoDOhUwJ4Q9mOuekXSlL6gLVghrI2o/9k="
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent opacity-60"></div>
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-emerald-900/0 group-hover:bg-emerald-900/70 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <motion.a 
                    href={project.liveDemo}
                    className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-full font-semibold hover:bg-emerald-500 transition-all transform hover:scale-105"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={`View live demo of ${project.name}`}
                  >
                    <Eye size={20} />
                    View Live Project
                  </motion.a>
                </div>
              </div>
              
              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-white">{project.name}</h3>
                  <div className="flex items-center text-emerald-400">
                    <Star size={16} className="fill-current mr-1" />
                    <span className="text-sm font-semibold">{project.rating}</span>
                  </div>
                </div>
                
                {/* Project Metrics */}
                <div className="flex items-center gap-4 mb-4 text-sm text-emerald-300">
                  <div className="flex items-center">
                    <Clock size={14} className="mr-1" />
                    <span>Completed in {project.completion}</span>
                  </div>
                  <div className="flex items-center">
                    <Users size={14} className="mr-1" />
                    <span>Client Satisfaction: 100%</span>
                  </div>
                </div>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech, i) => (
                    <span 
                      key={i} 
                      className="bg-emerald-900/50 text-emerald-300 text-xs px-3 py-1 rounded-full border border-emerald-700/30 hover:bg-emerald-800/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Description */}
                <p className="text-gray-300 text-base leading-relaxed mb-6">{project.description}</p>
                
                {/* Key Benefits */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-emerald-300">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    <span>Optimized for Core Web Vitals</span>
                  </div>
                  <div className="flex items-center text-sm text-emerald-300">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    <span>Mobile-First Responsive Design</span>
                  </div>
                  <div className="flex items-center text-sm text-emerald-300">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    <span>SEO-Optimized Structure</span>
                  </div>
                </div>
                
                {/* CTA Button */}
                <motion.a
                  href={project.liveDemo}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-lg font-semibold hover:from-emerald-500 hover:to-green-500 transition-all transform hover:scale-105"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  aria-label={`Explore ${project.name} live demo`}
                >
                  <ExternalLink size={18} />
                  Explore Live Project
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Conversion Section */}
        <motion.div 
          className="text-center mt-16 bg-gradient-to-r from-emerald-900/30 to-green-900/30 rounded-2xl p-8 border border-emerald-800/30 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Create Something Amazing Together?
          </h3>
          <p className="text-emerald-200 mb-6 text-lg">
            Let's build your next project with the same level of quality, performance, and attention to detail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-full font-semibold hover:from-emerald-500 hover:to-green-500 transition-all transform hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Start your project today"
            >
              Start Your Project Today
            </motion.button>
            <motion.button
              onClick={() => {
                const whyChooseSection = document.getElementById('why-choose-me');
                if (whyChooseSection) whyChooseSection.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-3 bg-transparent border-2 border-emerald-600 text-emerald-400 rounded-full font-semibold hover:bg-emerald-600 hover:text-white transition-all transform hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Learn why choose my services"
            >
              Why Choose Me?
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ProjectsSection;