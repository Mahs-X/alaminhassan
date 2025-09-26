'use client';
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Database, Zap, Server, Terminal, GitBranch } from 'lucide-react';

// Custom SVG Icons with consistent styling
const JavaScriptIcon = ({ className = "w-12 h-12 text-yellow-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 16 16" fill="currentColor">
    <path fillRule="evenodd" d="M14 0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zM9.053 7.596v3.127l-.007 1.752q0 .498-.186.752t-.556.263q-.342 0-.528-.234-.185-.234-.185-.684v-.175H6.37v.185q0 .665.253 1.113.255.45.703.674.44.225 1.016.225.88 0 1.406-.498.527-.498.527-1.485l.007-1.752V7.596zm3.808-.108q-.585 0-1.006.244a1.67 1.67 0 0 0-.634.674 2.1 2.1 0 0 0-.225.996q0 .753.293 1.182.303.42.967.732l.469.215q.438.186.625.43.185.244.185.635 0 .478-.166.703-.156.224-.527.224-.361.001-.547-.244-.186-.243-.205-.752h-1.162q.02.996.498 1.524.479.527 1.386.527.909 0 1.417-.518.507-.517.507-1.484 0-.81-.332-1.289t-1.045-.79l-.449-.196q-.39-.166-.556-.381-.166-.214-.166-.576 0-.4.165-.596.177-.195.508-.195.361 0 .508.234.156.234.176.703h1.123q-.03-.976-.498-1.484-.47-.518-1.309-.518"/>
  </svg>
);

const HTMLIcon = ({ className = "w-12 h-12 text-orange-500" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 16 16" fill="currentColor">
    <path fillRule="evenodd" d="M14 4.5V11h-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zm-9.736 7.35v3.999h-.791v-1.714H1.79v1.714H1V11.85h.791v1.626h1.682V11.85h.79Zm2.251.662v3.337h-.794v-3.337H4.588v-.662h3.064v.662zm2.176 3.337v-2.66h.038l.952 2.159h.516l.946-2.16h.038v2.661h.715V11.85h-.8l-1.14 2.596H9.93L8.79 11.85h-.805v3.999zm4.71-.674h1.696v.674H12.61V11.85h.79v3.325Z"/>
  </svg>
);

const CSSIcon = ({ className = "w-12 h-12 text-blue-500" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 16 16" fill="currentColor">
    <path fillRule="evenodd" d="M14 0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V0zM4.59 7.498q-.908 0-1.455.508-.547.507-.547 1.484v3.106q0 .986.527 1.484t1.406.498q.576 0 1.016-.224.45-.225.703-.674.255-.45.254-1.114v-.185h-1.22v.176q0 .449-.186.683t-.527.235q-.372-.01-.557-.264-.186-.255-.186-.752V9.686q0-.547.166-.811.177-.264.577-.264.321 0 .517.225.195.224.195.693v.205h1.23V9.52q0-.674-.243-1.124a1.55 1.55 0 0 0-.664-.673q-.42-.225-1.006-.225m4.214-.01q-.586 0-1.006.244a1.67 1.67 0 0 0-.635.674 2.1 2.1 0 0 0-.225.996q0 .753.293 1.182.304.42.967.732l.469.215q.44.186.625.43.186.244.186.635 0 .478-.166.703-.157.224-.528.224-.36 0-.547-.244-.185-.243-.205-.752H6.87q.02.996.498 1.524.479.527 1.387.527t1.416-.518.508-1.484q0-.81-.332-1.289-.333-.479-1.045-.79l-.45-.196q-.39-.166-.556-.381-.165-.214-.166-.576 0-.4.166-.596.175-.195.508-.195.36 0 .508.234.156.234.175.703h1.123q-.03-.976-.498-1.484-.468-.518-1.308-.518m4.057 0q-.585 0-1.006.244a1.67 1.67 0 0 0-.634.674 2.1 2.1 0 0 0-.225.996q0 .753.293 1.182.303.42.967.732l.469.215q.438.186.625.43.185.244.185.635 0 .478-.166.703-.156.224-.527.224-.361.001-.547-.244-.186-.243-.205-.752h-1.162q.02.996.498 1.524.479.527 1.386.527.909 0 1.417-.518.507-.517.507-1.484 0-.81-.332-1.289t-1.045-.79l-.449-.196q-.39-.166-.556-.381-.166-.214-.166-.576 0-.4.165-.596.177-.195.508-.195.361 0 .508.234.156.234.176.703h1.123q-.03-.976-.498-1.484-.47-.518-1.309-.518"/>
  </svg>
);

const BootstrapIcon = ({ className = "w-12 h-12 text-purple-500" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 16 16" fill="currentColor">
    <path d="M5.062 12h3.475c1.804 0 2.888-.908 2.888-2.396 0-1.102-.761-1.916-1.904-2.034v-.1c.832-.14 1.482-.93 1.482-1.816 0-1.3-.955-2.11-2.542-2.11H5.062zm1.313-4.875V4.658h1.78c.973 0 1.542.457 1.542 1.237 0 .802-.604 1.23-1.764 1.23zm0 3.762V8.162h1.822c1.236 0 1.887.463 1.887 1.348 0 .896-.627 1.377-1.811 1.377z"/>
    <path d="M0 4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4zm4-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V4a3 3 0 0 0-3-3z"/>
  </svg>
);

const NextJSIcon = ({ className = "w-12 h-12 text-emerald-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 172 172">
    <g fill="currentColor" fillRule="nonzero" stroke="none" strokeWidth="1" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="10" strokeDasharray="" strokeDashoffset="0">
      <path d="M21.5,21.5v129h64.5v-32.25v-64.5v-32.25zM86,53.75c0,17.7805 14.4695,32.25 32.25,32.25c17.7805,0 32.25,-14.4695 32.25,-32.25c0,-17.7805 -14.4695,-32.25 -32.25,-32.25c-17.7805,0 -32.25,14.4695 -32.25,32.25zM118.25,86c-17.7805,0 -32.25,14.4695 -32.25,32.25c0,17.7805 14.4695,32.25 32.25,32.25c17.7805,0 32.25,-14.4695 32.25,-32.25c0,-17.7805 -14.4695,-32.25 -32.25,-32.25z"/>
    </g>
  </svg>
);

const TailwindIcon = ({ className = "w-12 h-12 text-cyan-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.782 5.72a4.773 4.773 0 0 0-4.8 4.173 3.43 3.43 0 0 1 2.741-1.687c1.689 0 2.974 1.972 3.758 2.587a5.733 5.733 0 0 0 5.382.935c2-.638 2.934-2.865 3.137-3.921-.969 1.379-2.44 2.207-4.259 1.231-1.253-.673-2.19-3.438-5.959-3.318ZM6.8 11.979A4.772 4.772 0 0 0 2 16.151a3.431 3.431 0 0 1 2.745-1.687c1.689 0 2.974 1.972 3.758 2.587a5.733 5.733 0 0 0 5.382.935c2-.638 2.933-2.865 3.137-3.921-.97 1.379-2.44 2.208-4.259 1.231-1.253-.673-2.19-3.443-5.963-3.317Z"/>
  </svg>
);

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      staggerChildren: 0.1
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

const iconVariants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -10 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

const SkillsSection = () => {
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

  const skills = {
    core: [
      { name: 'Next.js', icon: <NextJSIcon />, level: 90 },
      { name: 'TailwindCSS', icon: <TailwindIcon />, level: 95 },
      { name: 'React.js', icon: <Code className="w-12 h-12 text-blue-400" />, level: 88 },
    ],
    supporting: [
      { name: 'HTML5', icon: <HTMLIcon />, level: 95 },
      { name: 'CSS3', icon: <CSSIcon />, level: 90 },
      { name: 'JavaScript', icon: <JavaScriptIcon />, level: 85 },
      { name: 'Bootstrap 5', icon: <BootstrapIcon />, level: 80 },
      { name: 'Express.js', icon: <Server className="w-12 h-12 text-gray-400" />, level: 75 },
      { name: 'MongoDB', icon: <Database className="w-12 h-12 text-green-500" />, level: 70 },
      { name: 'Node.js', icon: <Terminal className="w-12 h-12 text-green-600" />, level: 75 },
      { name: 'Git/GitHub', icon: <GitBranch className="w-12 h-12 text-red-400" />, level: 85 },
    ],
  };

  return (
    <motion.section
      id="skills"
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
            My Skills
          </span>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-emerald-500 rounded-full"></span>
        </motion.h2>
        
        {/* Core Skills */}
        <motion.div 
          className="mb-16"
          variants={itemVariants}
        >
          <h3 className="text-2xl font-semibold text-center mb-8 text-emerald-400">Core Technologies</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.core.map((skill, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center p-6 bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-lg border border-emerald-800/30 transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                variants={iconVariants}
                whileHover={{ y: -5 }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div 
                  className="mb-4 p-3 rounded-full bg-emerald-900/30"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  {skill.icon}
                </motion.div>
                <h4 className="text-xl font-medium text-white mb-2">{skill.name}</h4>
                
                {/* Skill level indicator */}
                <div className="w-full mt-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-emerald-300">Proficiency</span>
                    <span className="text-sm text-emerald-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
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
        </motion.div>

        {/* Supporting Skills */}
        <motion.div variants={itemVariants}>
          <h3 className="text-2xl font-semibold text-center mb-8 text-emerald-300">Supporting Technologies</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {skills.supporting.map((skill, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center p-4 bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-md border border-emerald-800/20 transform transition-all duration-300 hover:scale-105"
                variants={iconVariants}
                whileHover={{ y: -3 }}
                transition={{ delay: (skills.core.length + index) * 0.05 }}
              >
                <motion.div 
                  className="mb-3 p-2 rounded-full bg-emerald-900/20"
                  whileHover={{ rotate: 8, scale: 1.05 }}
                >
                  {skill.icon}
                </motion.div>
                <h4 className="text-base font-medium text-white text-center">{skill.name}</h4>
                
                {/* Mini skill indicator */}
                <div className="w-full mt-3">
                  <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-emerald-400 to-green-500 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, delay: 0.7 + index * 0.05 }}
                      viewport={{ once: true }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to action */}
        <motion.div 
          className="text-center mt-16"
          variants={itemVariants}
        >
          <p className="text-lg text-emerald-200 mb-6">
            Continuously learning and expanding my skill set to deliver cutting-edge solutions.
          </p>
          <motion.button
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-full font-semibold hover:from-emerald-500 hover:to-green-500 transition-all transform hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Get in touch for collaboration"
          >
            Let's Work Together
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default SkillsSection;