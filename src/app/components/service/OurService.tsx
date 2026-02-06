"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
  bgColor: string;
  iconColor: string;
}

const OurService = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const services: Service[] = [
    {
      icon: (
        <svg
          className="w-10 h-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Frontend Development Track",
      description:
        "Master HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, React.js, and Next.js with live projects and AI-powered coding from day one.",
      details: [
        "HTML5 & CSS3 with modern responsive design techniques and animations.",
        "JavaScript ES6+ including async/await, promises, and DOM manipulation.",
        "Bootstrap 5 & Tailwind CSS for rapid UI development and mobile-first design.",
        "React.js with Hooks, Context API, and component architecture best practices.",
        "Next.js for SEO-friendly, server-side rendered applications with routing.",
        "GitHub Copilot integration to code 3x faster like professional developers.",
      ],
      bgColor: "bg-gradient-to-br from-cyan-500 to-blue-600",
      iconColor: "text-white",
    },
    {
      icon: (
        <svg
          className="w-10 h-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <path d="M12 18h.01" />
        </svg>
      ),
      title: "Mobile App Development",
      description:
        "Build real Android & iOS apps using React Native. Learn app deployment on Google Play Console with hands-on projects.",
      details: [
        "React Native fundamentals: components, navigation, and state management.",
        "Native device features: camera, location, notifications, and storage.",
        "API integration for real-time data fetching and user authentication.",
        "Google Play Console setup: app signing, screenshots, and submission process.",
        "App Store optimization (ASO) to make your app discoverable and downloadable.",
        "Build and publish at least 2 live apps during the 12-week program.",
      ],
      bgColor: "bg-gradient-to-br from-green-500 to-emerald-400",
      iconColor: "text-white",
    },
    {
      icon: (
        <svg
          className="w-10 h-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
      title: "Backend & Database Mastery",
      description:
        "Build secure REST APIs with Node.js, Express, and master both SQL (PostgreSQL) and NoSQL (MongoDB) databases.",
      details: [
        "Node.js & Express.js for building scalable backend servers and APIs.",
        "RESTful API design with proper routing, middleware, and error handling.",
        "SQL databases (PostgreSQL) with complex queries, joins, and optimization.",
        "NoSQL databases (MongoDB) with schema design and aggregation pipelines.",
        "User authentication: JWT tokens, password hashing, and session management.",
        "File uploads, email sending, and payment gateway integration basics.",
      ],
      bgColor: "bg-gradient-to-br from-violet-500 to-purple-400",
      iconColor: "text-white",
    },
    {
      icon: (
        <svg
          className="w-10 h-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      title: "DevOps & Cloud Deployment",
      description:
        "Deploy websites live on internet using Azure, secure them with SSL, and master Git/GitHub for version control like real companies.",
      details: [
        "Git & GitHub: branching, merging, pull requests, and collaboration workflows.",
        "Azure Cloud deployment for hosting websites with custom domain setup.",
        "SSL certificate installation for HTTPS security (free using Let's Encrypt).",
        "Environment variables, secrets management, and production best practices.",
        "CI/CD basics: automated deployments when you push code to GitHub.",
        "All your projects will go LIVE on internet with real URLs you can share.",
      ],
      bgColor: "bg-gradient-to-br from-orange-500 to-amber-400",
      iconColor: "text-white",
    },
    {
      icon: (
        <svg
          className="w-10 h-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          <path d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
        </svg>
      ),
      title: "AI Tools Integration",
      description:
        "Learn to code with GitHub Copilot, ChatGPT, and Cursor AI from day one. Work like top developers who use AI to build 3x faster.",
      details: [
        "GitHub Copilot: AI pair programmer that suggests code as you type in VS Code.",
        "ChatGPT for debugging: paste your error, get instant solutions and explanations.",
        "Cursor AI editor: entire project context awareness for smarter code generation.",
        "AI-assisted testing: automatically generate unit tests for your functions.",
        "Using AI for documentation: write clean README files and code comments.",
        "Every single class uses AI tools — you'll graduate as an AI-powered developer.",
      ],
      bgColor: "bg-gradient-to-br from-pink-500 to-rose-400",
      iconColor: "text-white",
    },
    {
      icon: (
        <svg
          className="w-10 h-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
          <circle cx="8.5" cy="7" r="4" />
          <path d="M20 8v6M23 11h-6" />
        </svg>
      ),
      title: "Job Preparation & Placement",
      description:
        "Professional resume building, portfolio setup on GitHub, mock interviews, HR communication skills, and direct job referrals.",
      details: [
        "ATS-friendly resume creation that gets shortlisted by recruiters and HR systems.",
        "GitHub portfolio setup: professional README, pinned repos, and contribution graph.",
        "LinkedIn profile optimization with keywords that recruiters search for.",
        "Mock technical interviews: coding challenges, React questions, debugging problems.",
        "HR round preparation: salary negotiation, behavioral questions, company research.",
        "Direct job referrals to partner companies hiring React, Node.js, and mobile developers.",
      ],
      bgColor: "bg-gradient-to-br from-indigo-500 to-blue-400",
      iconColor: "text-white",
    },
    {
      icon: (
        <svg
          className="w-10 h-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
      ),
      title: "Lifetime Learning & Support",
      description:
        "Get lifetime access to all course materials, future updates, doubt clearing sessions, and mentorship even after course completion.",
      details: [
        "Lifetime access to all recorded sessions in HD quality with timestamped notes.",
        "Future course updates FREE: when we add new topics, you get them automatically.",
        "Private WhatsApp/Discord community for asking doubts anytime, even at 2 AM.",
        "Weekly doubt clearing sessions even after 12 weeks for alumni students.",
        "Career guidance calls when you're applying for jobs or switching companies.",
        "Access to new AI tools training as the industry evolves (GPT-5, Claude, etc.).",
      ],
      bgColor: "bg-gradient-to-br from-teal-500 to-cyan-400",
      iconColor: "text-white",
    },
    {
      icon: (
        <svg
          className="w-10 h-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
      title: "Real-World Project Building",
      description:
        "Build 15+ live projects including e-commerce sites, social media apps, todo apps, weather apps, and full-stack applications.",
      details: [
        "Portfolio website: showcase your skills with modern animations and responsive design.",
        "E-commerce product page: shopping cart, filters, product search, and checkout flow.",
        "Full-stack blog: user auth, CRUD operations, rich text editor, and comment system.",
        "Mobile todo app: local storage, notifications, and dark mode published on Playstore.",
        "Weather app: API integration, geolocation, and real-time data visualization.",
        "Social media clone: posts, likes, comments, user profiles, and image uploads.",
      ],
      bgColor: "bg-gradient-to-br from-red-500 to-pink-400",
      iconColor: "text-white",
    },
  ];

  const popupVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } }
  };

  const handleCardClick = (service: Service) => {
    setSelectedService(service);
  };

  const closePopup = () => {
    setSelectedService(null);
  };

  return (
    <section className="py-16 sm:py-20 px-4 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            className="inline-block bg-cyan-100 text-cyan-600 px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            What You&apos;ll Learn
          </motion.div>
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 sm:mb-6"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Complete <span className="text-cyan-600">Learning Tracks</span>
          </motion.h2>
          <motion.div
            className="w-24 sm:w-32 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full origin-center mb-6"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          />
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-4">
            From zero to hired developer in 3 months. Master frontend, backend, mobile apps, AI tools, and DevOps with live projects and job placement support.
          </p>
        </div>

        {/* Services Grid - Mobile Optimized */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -8 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleCardClick(service)}
            >
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] transition-all duration-500 h-full flex flex-col border-2 border-transparent hover:border-cyan-200">
                {/* Icon Circle */}
                <div className="flex justify-center mb-5 sm:mb-6">
                  <div
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl ${service.bgColor} flex items-center justify-center ${service.iconColor} shadow-lg transform group-hover:rotate-6 transition-transform duration-300`}
                  >
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 text-center min-h-[56px] flex items-center justify-center leading-tight px-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-center flex-grow">
                  {service.description}
                </p>
                <div className="mt-4 sm:mt-6 text-center">
                  <span className="text-cyan-600 font-bold text-sm group-hover:text-cyan-700 transition-colors">
                    Tap to see details →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-12 sm:mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-4 sm:mb-6 px-4">
            Ready to Master All These Skills?
          </h3>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Join our live sessions and start building real projects from day one. First session is absolutely FREE!
          </p>
          <Link href="/contactus">
            <motion.button
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join 1 WEEK Trial - Start Free Session
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </motion.button>
          </Link>
        </motion.div>

        {/* Popup Modal - Mobile Optimized */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 sm:p-6 md:p-8 lg:p-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePopup}
            >
              <motion.div
                className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 max-w-lg w-full mx-auto shadow-2xl max-h-[85vh] sm:max-h-[calc(100vh-96px)] overflow-y-auto"
                variants={popupVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-center mb-5 sm:mb-6">
                  <div
                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-xl sm:rounded-2xl ${selectedService.bgColor} flex items-center justify-center ${selectedService.iconColor} shadow-xl`}
                  >
                    {selectedService.icon}
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-3 sm:mb-4 text-center px-2">
                  {selectedService.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-6 text-center leading-relaxed">
                  {selectedService.description}
                </p>

                {/* Details as bullet points */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl sm:rounded-2xl p-5 sm:p-6 mb-6 border border-gray-200">
                  <h4 className="font-bold text-gray-900 mb-4 text-sm sm:text-base">What You&apos;ll Master:</h4>
                  <ul className="text-gray-700 text-xs sm:text-sm space-y-3">
                    {selectedService.details.map((point: string, idx: number) => (
                      <li key={idx} className="flex items-start">
                        <svg className="w-5 h-5 text-cyan-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className="w-full bg-gradient-to-r from-gray-900 to-gray-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base hover:from-gray-800 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  onClick={closePopup}
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default OurService;