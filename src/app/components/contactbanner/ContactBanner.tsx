"use client";
import React from "react";
import { ArrowRight, CheckCircle, Calendar, Code, Smartphone, Cloud, Briefcase, Sparkles, Award, Users, Clock } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface Week {
  week: string;
  title: string;
  topics: string[];
  project: string;
  icon: React.ReactNode;
  color: string;
}

export default function ContactSection() {
  const curriculum: Week[] = [
    {
      week: "Week 1-2",
      title: "Frontend Fundamentals",
      topics: ["HTML5 & CSS3 Mastery", "JavaScript ES6+", "Responsive Design", "Bootstrap & Tailwind CSS"],
      project: "Personal Portfolio Website",
      icon: <Code size={24} />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      week: "Week 3-4",
      title: "React.js Development",
      topics: ["Components & Props", "Hooks & State Management", "React Router", "API Integration"],
      project: "E-commerce Product Page",
      icon: <Code size={24} />,
      color: "from-purple-500 to-pink-500",
    },
    {
      week: "Week 5-6",
      title: "Next.js & Backend Basics",
      topics: ["Next.js Framework", "Node.js & Express", "REST APIs", "Authentication"],
      project: "Full-Stack Blog Application",
      icon: <Code size={24} />,
      color: "from-green-500 to-emerald-500",
    },
    {
      week: "Week 7-8",
      title: "Databases & Mobile Apps",
      topics: ["SQL & NoSQL", "React Native Setup", "Mobile UI Components", "App Navigation"],
      project: "Mobile Todo App",
      icon: <Smartphone size={24} />,
      color: "from-orange-500 to-red-500",
    },
    {
      week: "Week 9-10",
      title: "Advanced App Development",
      topics: ["Native Features", "API Integration in Apps", "Google Play Console", "App Deployment"],
      project: "News App Live on Playstore",
      icon: <Smartphone size={24} />,
      color: "from-indigo-500 to-purple-500",
    },
    {
      week: "Week 11",
      title: "DevOps & Deployment",
      topics: ["Git & GitHub", "Azure Cloud", "SSL & Security", "CI/CD Pipelines"],
      project: "Deploy All Projects Live",
      icon: <Cloud size={24} />,
      color: "from-teal-500 to-cyan-500",
    },
    {
      week: "Week 12",
      title: "Job Preparation",
      topics: ["Resume Building", "Portfolio Setup", "Mock Interviews", "HR Techniques"],
      project: "Complete Job Application Kit",
      icon: <Briefcase size={24} />,
      color: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#E6F7FF] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* ═══════════════════════════════════════════
            HERO SECTION
            ═══════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 bg-[#0092B8]/10 border border-[#0092B8]/20 rounded-full px-5 py-2 mb-6">
            <span className="w-2 h-2 bg-[#0092B8] rounded-full animate-pulse" />
            <span className="text-[#0092B8] text-sm font-semibold">Only 10 Seats Per Batch – First Come, First Served</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-6 leading-tight">
            From Zero to <span className="text-[#0092B8]">Full-Stack Developer</span><br />
            in Just 12 Weeks
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto mb-8 leading-relaxed">
            Learn <strong>Frontend, React, Next.js, Mobile Apps, DevOps, and AI Tools</strong> from a working Software Engineer with <strong>3+ years of real industry experience</strong>.
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            {[
              { icon: <Users />, label: "Max 10", sub: "Students Only" },
              { icon: <Calendar />, label: "12 Weeks", sub: "Complete Training" },
              { icon: <Award />, label: "₹1,500", sub: "Per Month" },
              { icon: <Clock />, label: "1 Week", sub: "Free Trial" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-3 bg-white border-2 border-gray-200 rounded-xl px-5 py-3 shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="text-[#0092B8]">{stat.icon}</div>
                <div className="text-left">
                  <p className="text-xl font-bold text-black">{stat.label}</p>
                  <p className="text-xs text-gray-600">{stat.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Main CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Link href="/contactus">
              <button className="group relative bg-gradient-to-r from-[#0092B8] to-blue-600 text-white font-bold text-lg px-10 py-5 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 overflow-hidden">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                
                <span className="relative z-10 flex items-center gap-3">
                  <Sparkles size={24} />
                  Join 1 Week Free Trial
                  <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </Link>
            <p className="text-sm text-gray-600 mt-4">
              No credit card needed. No commitment. Just <strong>real learning</strong>.
            </p>
          </motion.div>
        </motion.div>

        {/* ═══════════════════════════════════════════
            VALUE PROPOSITION
            ═══════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 p-8 sm:p-10 md:p-12 mb-16"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
              Why <span className="text-[#0092B8]">Digiente</span> Is Different
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              I&apos;m not a bootcamp instructor reading slides. I&apos;m a <strong>working Software Engineer</strong> who codes every single day — and I teach from <strong>real experience</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Small Batches", desc: "Only 10 students — not 100. You get real attention, not a seat number.", icon: <Users className="text-[#0092B8]" size={32} /> },
              { title: "Live Projects", desc: "Build real apps — portfolio, e-commerce, blog, mobile app on PlayStore.", icon: <Code className="text-green-500" size={32} /> },
              { title: "AI Tools Taught", desc: "Learn GitHub Copilot, Cursor, ChatGPT — tools I use at work daily.", icon: <Sparkles className="text-purple-500" size={32} /> },
              { title: "Job Support", desc: "Resume building, mock interviews, referrals — help landing your 1st job.", icon: <Briefcase className="text-orange-500" size={32} /> },
              { title: "₹1,500 Only", desc: "97% cheaper than ₹40,000 bootcamps. Same skills, honest price.", icon: <Award className="text-yellow-500" size={32} /> },
              { title: "Free Trial", desc: "Try 1 week free. If you don't like it, walk away. No hard feelings.", icon: <CheckCircle className="text-cyan-500" size={32} /> },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#0092B8] hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      

        {/* ═══════════════════════════════════════════
            BONUS SECTION
            ═══════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#007BDB] text-white rounded-2xl p-8 sm:p-10 md:p-12 text-center shadow-2xl mb-16"
        >
          <Sparkles size={48} className="mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Bonus: <span className="text-yellow-300">AI Tools Mastery</span>
          </h2>
          <p className="text-lg sm:text-xl mb-6 text-purple-100 max-w-3xl mx-auto leading-relaxed">
            Learn <strong>GitHub Copilot, Cursor AI, and ChatGPT</strong> — the exact tools I use at my company every single day to code 3x faster.
            This isn&apos;t theory — this is <strong>real AI-powered development</strong>.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {["GitHub Copilot", "Cursor AI", "ChatGPT for Coding", "AI Debugging", "Code Generation"].map((tool, i) => (
              <span key={i} className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full font-semibold">
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
        

        {/* ═══════════════════════════════════════════
            FINAL CTA SECTION
            ═══════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-br from-[#0092B8] to-blue-600 text-white rounded-2xl p-10 sm:p-12 md:p-16 text-center shadow-2xl"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your <span className="text-yellow-300">Developer Journey?</span>
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Join the <strong>1-week free trial</strong>. Attend live sessions. Ask questions. Build projects. If you like it, continue for just <strong>₹1,500/month</strong>.
            If not, no hard feelings.
          </p>

          <Link href="/contactus">
            <button className="group bg-white text-[#0092B8] font-bold text-xl px-12 py-6 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 mb-6">
              <span className="flex items-center gap-3">
                <Sparkles size={24} />
                Join 1 Week Free Trial
                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </Link>

          <p className="text-sm text-blue-200">
            No credit card. No risk. Just <strong className="text-white">real learning from a real engineer</strong>.
          </p>

          {/* Trust signals */}
          <div className="flex flex-wrap justify-center gap-6 mt-10 pt-8 border-t border-white/20">
            <div className="flex items-center gap-2 text-blue-100">
              <CheckCircle size={20} />
              <span className="text-sm">3+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2 text-blue-100">
              <CheckCircle size={20} />
              <span className="text-sm">Max 10 Students</span>
            </div>
            <div className="flex items-center gap-2 text-blue-100">
              <CheckCircle size={20} />
              <span className="text-sm">Live Projects</span>
            </div>
            <div className="flex items-center gap-2 text-blue-100">
              <CheckCircle size={20} />
              <span className="text-sm">Job Support</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}