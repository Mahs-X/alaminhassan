'use client';
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Database, Zap, Heart } from 'lucide-react';
import Image from 'next/image';

const sectionVariants = {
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

const AboutMe = () => {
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

  const skills = [
    { icon: <Code size={20} />, name: 'Frontend Development', level: 90 },
    { icon: <Cpu size={20} />, name: 'Next.js', level: 85 },
    { icon: <Database size={20} />, name: 'MongoDB', level: 75 },
    { icon: <Zap size={20} />, name: 'TailwindCSS', level: 95 }
  ];

  return (
    <motion.section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-emerald-950 py-16 px-4"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Interactive blur effect that follows cursor */}
      <div 
        className="absolute hidden md:block pointer-events-none z-0 transition-all duration-300"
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
          className="text-4xl font-bold text-center mb-12 relative pb-4"
          variants={itemVariants}
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-500">
            About Me
          </span>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-emerald-500 rounded-full"></span>
        </motion.h2>
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-10 border border-emerald-800/30">
          <motion.div 
            className="w-full lg:w-2/5 flex justify-center"
            variants={itemVariants}
          >
            <div className="relative">
              <Image
              src="/lk.webp"
              alt="This is the picture of alamin hassan a web developer and designer"
              width={300}
              height={300}
             className="w-92 h-92 md:w-80 md:h-80 lg:w-72 lg:h-72 rounded-2xl object-cover border-4 border-emerald-500/20 shadow-lg"
              loading="eager"
              fetchPriority="high" // Next.js 13+ feature for image loading
              priority
              quality={100}
              />
              <motion.div 
                className="absolute -bottom-4 -right-4 bg-emerald-900 text-emerald-100 px-4 py-2 rounded-lg shadow-lg flex items-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
              >
                <Heart className="mr-2 fill-emerald-500" size={16} />
                <span>Open to work</span>
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div 
            className="w-full lg:w-3/5 text-center lg:text-left"
            variants={itemVariants}
          >
            <h3 className="text-2xl md:text-3xl font-semibold mb-4 text-emerald-400">Self-Taught Developer</h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I'm a passionate self-taught web developer dedicated to creating modern and user-friendly digital experiences. 
              I specialize in Next.js, TailwindCSS, and MongoDB, and I'm continuously expanding my skills with technologies 
              like React, Node.js, and Express.js. My goal is to help businesses bring their ideas to life through modern 
              web solutions that are both functional and beautiful.
            </p>
            
            <div className="mb-6">
              <h4 className="text-xl font-medium text-emerald-300 mb-4">My Skills</h4>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="mr-3 text-emerald-400">
                      {skill.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-emerald-400">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-emerald-400 to-green-500 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div
              className="flex flex-wrap justify-center lg:justify-start gap-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              viewport={{ once: true }}
            >
              {['Next.js', 'React', 'TailwindCSS', 'MongoDB', 'Node.js', 'Express'].map((tech, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-emerald-900/50 text-emerald-300 rounded-full text-sm border border-emerald-700/30"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutMe;