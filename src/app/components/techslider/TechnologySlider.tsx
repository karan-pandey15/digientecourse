"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, easeOut, easeInOut } from "framer-motion";
import { Sparkles } from "lucide-react";

const TechSlider: React.FC = () => {
  const technologies = [
    // ── Frontend Fundamentals ──
    { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", category: "Frontend" },
    { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", category: "Frontend" },
    { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", category: "Frontend" },
    { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", category: "Frontend" },
    { name: "Bootstrap", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", category: "Frontend" },
    { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", category: "Frontend" },
    
    // ── React & Next.js ──
    { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", category: "Frontend" },
    { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", category: "Frontend" },
    { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", category: "Mobile" },
    
    // ── Backend ──
    { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", category: "Backend" },
    { name: "Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", category: "Backend" },
    
    // ── Databases ──
    { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", category: "Database" },
    { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", category: "Database" },
    { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", category: "Database" },
    
    // ── DevOps & Cloud ──
    { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", category: "DevOps" },
    { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", category: "DevOps" },
    { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", category: "Cloud" },
    { name: "Vercel", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg", category: "Cloud" },
    
    // ── AI TOOLS (Custom logos using emoji/icons for now) ──
    { name: "GitHub Copilot", logo: "/icons/copilot.svg", category: "AI", isAI: true, emoji: "🤖" },
    { name: "ChatGPT", logo: "/icons/chatgpt.svg", category: "AI", isAI: true, emoji: "💬" },
    { name: "Cursor AI", logo: "/icons/cursor.svg", category: "AI", isAI: true, emoji: "◎" },
    { name: "Claude", logo: "/icons/claude.svg", category: "AI", isAI: true, emoji: "🧠" },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [sliderIndex, setSliderIndex] = useState(0);
  const [introDone, setIntroDone] = useState(false);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // Auto scroll AFTER intro animation
  useEffect(() => {
    if (!isVisible || !introDone) return;
    const interval = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % technologies.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [isVisible, introDone, technologies.length]);

  // Variants for headings
  const headingLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: easeOut },
    },
  };
  const headingRight = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: easeOut },
    },
  };
  const border = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: easeOut, delay: 0.9 },
    },
  };

  // Card intro animation
  const cardVariants = {
    hiddenLeft: { opacity: 0, x: -150 },
    hiddenRight: { opacity: 0, x: 150 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05, duration: 0.4, ease: easeOut },
    }),
    hover: {
      scale: 1.08,
      y: -8,
      transition: { duration: 0.3, ease: easeInOut },
    },
  };

  return (
    <div ref={sectionRef} className="w-full pt-16 pb-12 bg-gradient-to-br from-white via-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 mb-4">
            <motion.div
              variants={headingLeft}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              className="text-4xl md:text-6xl font-bold text-black"
            >
              Master Industry-Leading
            </motion.div>
            <motion.div
              variants={headingRight}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              className="text-4xl md:text-6xl font-bold text-[#0092B8]"
            >
              Technologies
            </motion.div>
          </div>
          <motion.div
            variants={border}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            className="w-32 h-1 bg-gradient-to-r from-[#0092B8] to-blue-600 mx-auto rounded-full origin-center"
          />
          
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-gray-600 text-lg mt-4 max-w-3xl mx-auto"
          >
            From <strong>HTML to React Native</strong>, plus <strong className="text-purple-600">AI Tools</strong> like GitHub Copilot, ChatGPT & Cursor — everything you need to build modern apps.
          </motion.p>
        </div>

        {/* Slider */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 w-20 md:w-32 h-full bg-gradient-to-r from-white via-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 w-20 md:w-32 h-full bg-gradient-to-l from-white via-white to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex gap-6 md:gap-8"
            animate={{ x: -sliderIndex * 192 }}
            transition={{ duration: 0.7, ease: easeInOut }}
            onAnimationComplete={() => setIntroDone(true)}
          >
            {technologies.map((tech, index) => {
              const isLeft = index % 6 < 3;
              const isAI = tech.isAI || false;
              
              return (
                <motion.div
                  key={index}
                  custom={index}
                  variants={cardVariants}
                  initial={isLeft ? "hiddenLeft" : "hiddenRight"}
                  animate={isVisible ? "visible" : isLeft ? "hiddenLeft" : "hiddenRight"}
                  whileHover="hover"
                  className="flex-shrink-0 w-36 md:w-44 lg:w-48"
                >
                  <div
                    className={`relative p-6 md:p-8 rounded-2xl transition-all duration-300 group cursor-pointer border-2 ${
                      isAI
                        ? "bg-gradient-to-br from-purple-50 to-pink-50 border-purple-300 hover:border-purple-500"
                        : "bg-white border-gray-200 hover:border-[#0092B8]"
                    }`}
                  >
                    {/* AI Badge */}
                    {isAI && (
                      <div className="absolute -top-3 -right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                        <Sparkles size={12} />
                        AI
                      </div>
                    )}

                    <div className="text-center">
                      <div className="flex justify-center items-center mb-4 h-16 md:h-20">
                        {isAI ? (
                          // For AI tools, use emoji as fallback (replace with actual logos later)
                          <div className="text-5xl md:text-6xl">{tech.emoji}</div>
                        ) : (
                          <img
                            src={tech.logo}
                            alt={tech.name}
                            className="w-12 h-12 md:w-16 md:h-16 object-contain transition-transform duration-300 group-hover:scale-110"
                            loading="lazy"
                          />
                        )}
                      </div>
                      <h3
                        className={`font-semibold text-sm md:text-base lg:text-lg transition-colors duration-300 text-center ${
                          isAI ? "text-purple-700 group-hover:text-purple-900" : "text-gray-700 group-hover:text-[#0092B8]"
                        }`}
                      >
                        {tech.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">{tech.category}</p>
                    </div>

                    {/* Hover background effect */}
                    <div
                      className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 ${
                        isAI ? "bg-gradient-to-br from-purple-100 to-pink-100" : "bg-gradient-to-br from-[#0092B8]/5 to-blue-50"
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Category Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {[
            { label: "Frontend", color: "bg-blue-100 text-blue-700 border-blue-300" },
            { label: "Backend", color: "bg-green-100 text-green-700 border-green-300" },
            { label: "Mobile", color: "bg-orange-100 text-orange-700 border-orange-300" },
            { label: "Database", color: "bg-yellow-100 text-yellow-700 border-yellow-300" },
            { label: "DevOps", color: "bg-gray-100 text-gray-700 border-gray-300" },
            { label: "Cloud", color: "bg-cyan-100 text-cyan-700 border-cyan-300" },
            { label: "AI Tools", color: "bg-purple-100 text-purple-700 border-purple-300", icon: <Sparkles size={14} /> },
          ].map((cat, i) => (
            <div
              key={i}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold border-2 flex items-center gap-1.5 ${cat.color}`}
            >
              {cat.icon}
              {cat.label}
            </div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="text-center mt-10"
        >
          <p className="text-sm text-gray-500">
            <strong className="text-black">22+ technologies</strong> covered in the <strong className="text-[#0092B8]">12-week program</strong> — from basics to deployment + AI-powered development.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default TechSlider;