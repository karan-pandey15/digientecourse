"use client"; 
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { 
  Phone, 
  CheckCircle2, 
  Users, 
  Clock, 
  Video, 
  Code, 
  Briefcase,
  Award,
  Star,
  ChevronRight,
  Zap,
  Target,
  TrendingUp,
  Smartphone,
  Database,
  Globe,
  Shield,
  Rocket,
  Brain,
  MessageCircle,
  Play,
  Download,
  GitBranch,
  Server,
  Cloud,
  Boxes,
  Layers,
  FileCode,
  Plus,
  Minus
} from "lucide-react";

import { useRouter } from "next/navigation";

const detailedCurriculum = [
  {
    category: "Frontend Fundamentals",
    icon: Globe,
    color: "cyan",
    weeks: "Week 1-2",
    description: "Master the building blocks of the web with modern practices.",
    topics: [
      {
        title: "HTML5 & Web Basics",
        details: ["Semantic HTML & SEO", "Forms & Validations", "Audio, Video & Canvas", "Browser DOM & Events", "Accessibility (A11y)"]
      },
      {
        title: "CSS3 & Modern Styling",
        details: ["Flexbox & CSS Grid", "Responsive Design", "Animations & Transitions", "SASS/SCSS & CSS Modules", "Tailwind CSS & Bootstrap"]
      },
      {
        title: "JavaScript ES6+ Mastery",
        details: ["Scope, Hoisting & Closures", "Async/Await & Promises", "Destructuring & Spread/Rest", "ES Modules (Import/Export)", "Fetch API & JSON"]
      }
    ]
  },
  {
    category: "React.js Mastery",
    icon: Code,
    color: "blue",
    weeks: "Week 3-4",
    description: "Build powerful, scalable user interfaces with React.",
    topics: [
      {
        title: "React Core Foundations",
        details: ["Virtual DOM & JSX Rules", "Functional Components", "Props & Composition", "Conditional Rendering", "Lists & Keys (map)"]
      },
      {
        title: "Hooks & State Management",
        details: ["useState & useReducer", "useEffect & Cleanup", "useRef, useMemo & useCallback", "Context API & Provider", "Custom Hooks Development"]
      },
      {
        title: "Advanced React Ecosystem",
        details: ["React Router (SPA)", "Redux Toolkit & Store", "React Hook Form & Yup", "Axios & API Integration", "TanStack Query (Optional)"]
      },
      {
        title: "Performance & Patterns",
        details: ["React.memo & Suspense", "Code Splitting & Lazy Loading", "Higher Order Components (HOC)", "Compound Components", "Error Boundaries & Portals"]
      }
    ]
  },
  {
    category: "Next.js & Backend Mastery",
    icon: Server,
    color: "violet",
    weeks: "Week 5-6",
    description: "Full-stack development with modern frameworks.",
    topics: [
      {
        title: "Next.js 15+ (App Router)",
        details: ["Server & Client Components", "SSR, SSG & ISR", "API Routes & Server Actions", "Middleware & Routing", "Metadata & SEO"]
      },
      {
        title: "Node.js & Express",
        details: ["Event Loop & File System", "Express Routing & Middleware", "Request/Response Cycle", "Error Handling & Logging", "RESTful API Architecture"]
      },
      {
        title: "Authentication & Security",
        details: ["JWT (Access/Refresh Tokens)", "Bcrypt Password Hashing", "Role-based Access Control", "OAuth & NextAuth.js", "XSS & CSRF Protection"]
      }
    ]
  },
  {
    category: "Databases & Mobile Apps",
    icon: Database,
    color: "green",
    weeks: "Week 7-10",
    description: "Connect to data and build mobile experiences.",
    topics: [
      {
        title: "Database Engineering",
        details: ["SQL (PostgreSQL/MySQL)", "NoSQL (MongoDB & Mongoose)", "Schema Design & Indexing", "Query Optimization", "Prisma ORM (Optional)"]
      },
      {
        title: "React Native Mobile Dev",
        details: ["Native Components & APIs", "React Navigation (Stack/Tabs)", "Animations & Reanimated", "Push Notifications", "Device Features (Camera/GPS)"]
      },
      {
        title: "Production Deployment",
        details: ["Google Play Console Setup", "App Store Guidelines", "CI/CD for Mobile", "Over-the-Air (OTA) Updates", "App Signing & Publishing"]
      }
    ]
  },
  {
    category: "AI Tools & Career",
    icon: Brain,
    color: "amber",
    weeks: "Week 11-12",
    description: "Boost productivity with AI and land your dream job.",
    topics: [
      {
        title: "AI Tools Mastery",
        details: ["GitHub Copilot Mastery", "ChatGPT Prompt Engineering", "Cursor AI Editor (Composer)", "AI-Assisted Debugging", "v0.dev for UI"]
      },
      {
        title: "DevOps & Cloud",
        details: ["Git & GitHub Workflow", "Azure & Vercel Hosting", "SSL, Domains & DNS", "CI/CD Pipelines", "Environment Variables"]
      },
      {
        title: "Job Application Kit",
        details: ["ATS-Friendly Resume", "GitHub Portfolio Setup", "LinkedIn Optimization", "Mock Technical Interviews", "HR Round Strategies"]
      }
    ]
  }
];

const HomePage: React.FC = () => {
    const router = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [expandedCategory, setExpandedCategory] = useState<string | null>("React.js Mastery");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

    const handleJoinNow = () => {
    router.push("/contactus");
  };

  const scaleX = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["0px", "24px"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  return (
    <>
      {/* Hero Section - Mobile Optimized */}
      <section
        ref={containerRef}
        className="relative overflow-hidden bg-gradient-to-b from-cyan-50 via-white to-gray-50 min-h-screen"
      >
        {/* Video Background */}
        <div className="absolute inset-0">
          <motion.video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{ scaleX, borderRadius, opacity }}
          >
            <source src="/video/Hero2.mp4" type="video/mp4" />
          </motion.video>
          <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/70 to-white/90" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20 sm:py-24 lg:py-28 flex flex-col items-center justify-center min-h-screen">
          <div className="max-w-6xl mx-auto text-center">
            
            {/* Badge - Mobile Optimized */}
            <motion.div
              className="inline-flex items-center gap-2 bg-cyan-100 border border-cyan-300 rounded-full px-4 py-2.5 mb-6 sm:mb-8"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
              <span className="text-xs sm:text-sm font-bold text-cyan-900 uppercase tracking-wide">
                Live Mentorship • Get Job Ready in 3 Months
              </span>
            </motion.div>

            {/* Main Heading - Mobile First */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight px-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              From Zero to<br />
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Hired Developer
              </span>
            </motion.h1>

            <motion.div
              className="flex flex-col items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 px-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.div
                className="h-1 w-20 sm:w-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: "5rem" }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 1, delay: 0.6 }}
              />
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-gray-900">
                Master Full-Stack + AI in 3 Months
              </h2>
            </motion.div>

            {/* Subheading - Mobile Optimized */}
            {/* <motion.p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Learn <span className="font-black text-cyan-600">Frontend, Backend, App Development, AI Tools, DevOps</span> and get hired as a developer. 
              <span className="block mt-2 font-bold text-gray-900">Live sessions • Real projects • Job referrals • Interview prep</span>
            </motion.p> */}

            {/* CTA Buttons - Mobile First */}
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 px-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
                  <motion.button
                           onClick={handleJoinNow}
                           whileHover={{ scale: 1.02 }}
                           whileTap={{ scale: 0.98 }}
                           className="w-full bg-[#0092B8] hover:bg-[#007A9A] text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                         >
                           Join 1 WEEK Trial - Start Free Session
                           <Icon icon="mdi:arrow-right" className="w-6 h-6" />
                         </motion.button>

              <Link href="#curriculum" className="w-full sm:w-auto">
                <motion.button
                  className="w-full sm:w-auto bg-white text-gray-900 px-6 sm:px-8 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  See Complete Curriculum
                  <ChevronRight size={20} />
                </motion.button>
              </Link>
            </motion.div>

            {/* Trust Line - Mobile Optimized */}
            <motion.div
              className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-gray-700 px-4 text-sm sm:text-base"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <div className="flex items-center gap-2">
                <Award className="text-cyan-600" size={18} />
                <span className="font-semibold">3+ Years Experience</span>
              </div>
              <div className="hidden sm:block w-1 h-1 bg-gray-400 rounded-full" />
              <div className="flex items-center gap-2">
                <Users className="text-cyan-600" size={18} />
                <span className="font-semibold">Small Batches (Max 10)</span>
              </div>
              <div className="hidden sm:block w-1 h-1 bg-gray-400 rounded-full" />
              <div className="flex items-center gap-2">
                <TrendingUp className="text-cyan-600" size={18} />
                <span className="font-bold text-lg sm:text-xl">₹1,499/month</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section - Mobile Optimized */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {[
              { num: "100%", label: "Practical Projects", icon: Code },
              { num: "3 Months", label: "Job Ready", icon: Rocket },
              { num: "Live", label: "Sessions Daily", icon: Video },
              { num: "AI Tools", label: "Integration", icon: Brain },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-2xl p-4 sm:p-6 text-center hover:border-cyan-500 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <stat.icon className="mx-auto mb-2 sm:mb-3 text-cyan-600" size={28} />
                <div className="text-2xl sm:text-3xl font-black text-gray-900 mb-1">{stat.num}</div>
                <div className="text-xs sm:text-sm text-gray-600 font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section - Mobile First */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            
            <motion.div
              className="text-center mb-10 sm:mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block bg-red-100 text-red-600 px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide mb-3 sm:mb-4">
                The Reality Check
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 sm:mb-6 px-2">
                Why 90% of Learners<br />
                <span className="text-red-600">Never Get Hired</span>
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
              {[
                {
                  icon: "💸",
                  title: "Expensive Bootcamps (₹50,000+)",
                  description: "Teach outdated theory. No real-world projects, no AI tools, no job preparation.",
                },
                {
                  icon: "😵",
                  title: "YouTube = Confusion",
                  description: "Free but unstructured. You watch 100 tutorials and still can't build anything.",
                },
                {
                  icon: "❌",
                  title: "Can't Clear Interviews",
                  description: "You know syntax but can't explain your code or solve real problems.",
                },
                {
                  icon: "🤖",
                  title: "No AI Skills = No Job",
                  description: "Companies want developers who use GitHub Copilot, ChatGPT, and AI tools daily.",
                },
              ].map((pain, index) => (
                <motion.div
                  key={index}
                  className="bg-white border-2 border-gray-200 rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:border-cyan-500 hover:shadow-xl transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{pain.icon}</div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{pain.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{pain.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center text-white"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-3 sm:mb-4 flex items-center justify-center gap-2 flex-wrap">
                <Zap size={24} />
                <span>The Solution: Learn What Companies Actually Need</span>
              </h3>
              <p className="text-base sm:text-lg opacity-95 leading-relaxed">
                Full-Stack Development + Mobile Apps + AI Tools + DevOps — taught by a working professional who knows exactly what gets you hired.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Complete Tech Stack - Mobile Optimized */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            <motion.div
              className="text-center mb-10 sm:mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block bg-cyan-100 text-cyan-600 px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide mb-3 sm:mb-4">
                Complete Technology Stack
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 sm:mb-6 px-2">
                Everything You&apos;ll <span className="text-cyan-600">Master</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4">
                From HTML to deployment, from web apps to mobile apps, from databases to AI tools
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                { 
                  icon: Code, 
                  color: "cyan",
                  title: "Frontend Development", 
                  skills: ["HTML5 & CSS3", "JavaScript (ES6+)", "Bootstrap & Tailwind", "React.js & Next.js"],
                  badge: "Week 1-4"
                },
                { 
                  icon: Server, 
                  color: "blue",
                  title: "Backend Development", 
                  skills: ["Node.js & Express", "REST APIs", "Authentication & Security", "File Handling"],
                  badge: "Week 5-6"
                },
                { 
                  icon: Smartphone, 
                  color: "violet",
                  title: "Mobile App Development", 
                  skills: ["React Native", "iOS & Android", "Google Play Console", "App Deployment"],
                  badge: "Week 9-10"
                },
                { 
                  icon: Database, 
                  color: "green",
                  title: "Databases", 
                  skills: ["SQL (PostgreSQL)", "NoSQL (MongoDB)", "Database Design", "Query Optimization"],
                  badge: "Week 7-8"
                },
                { 
                  icon: Brain, 
                  color: "amber",
                  title: "AI Tools Mastery", 
                  skills: ["GitHub Copilot", "ChatGPT for Coding", "Cursor AI Editor", "AI Debugging"],
                  badge: "Every Week"
                },
                { 
                  icon: Cloud, 
                  color: "pink",
                  title: "DevOps & Deployment", 
                  skills: ["Git & GitHub", "Azure Cloud", "CI/CD Pipelines", "Website Security (SSL)"],
                  badge: "Week 11-12"
                },
              ].map((stack, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:border-cyan-500 hover:shadow-xl transition-all duration-300 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`bg-${stack.color}-100 w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center group-hover:bg-${stack.color}-500 transition-colors`}>
                      <stack.icon className={`text-${stack.color}-600 group-hover:text-white transition-colors`} size={24} />
                    </div>
                    <span className={`bg-${stack.color}-100 text-${stack.color}-600 px-3 py-1 rounded-full text-xs font-bold`}>
                      {stack.badge}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{stack.title}</h3>
                  <ul className="space-y-2">
                    {stack.skills.map((skill, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                        <CheckCircle2 className="text-cyan-500 flex-shrink-0" size={16} />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What's Included - Mobile First */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            <motion.div
              className="text-center mb-10 sm:mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block bg-green-100 text-green-600 px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide mb-3 sm:mb-4">
                Everything Included
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 sm:mb-6 px-2">
                What You <span className="text-green-600">Get</span>
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                { icon: Video, title: "Live Sessions Daily", description: "2 hours of live coding every day with real projects" },
                { icon: Users, title: "Small Batch (Max 10)", description: "Personal attention and doubt clearing guaranteed" },
                { icon: Clock, title: "Lifetime Access", description: "All recorded sessions + future updates free" },
                { icon: Code, title: "15+ Real Projects", description: "Portfolio-ready projects you can showcase" },
                { icon: Briefcase, title: "Resume Building", description: "ATS-friendly resume that gets shortlisted" },
                { icon: Target, title: "Job Referrals", description: "Direct referrals to hiring companies" },
                { icon: MessageCircle, title: "Interview Prep", description: "Mock interviews + HR round preparation" },
                { icon: Brain, title: "AI Tools Training", description: "Master Copilot, ChatGPT, Cursor from day 1" },
                { icon: GitBranch, title: "GitHub Portfolio", description: "Professional GitHub profile setup" },
                { icon: Globe, title: "Live Website Deploy", description: "Deploy your projects live on internet" },
                { icon: Smartphone, title: "Playstore Publishing", description: "Publish your app on Google Play" },
                { icon: Shield, title: "Security Best Practices", description: "Learn SSL, authentication, data protection" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-white border-2 border-gray-200 rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:border-cyan-500 hover:shadow-xl transition-all duration-300 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="bg-cyan-100 w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-cyan-500 transition-colors">
                    <item.icon className="text-cyan-600 group-hover:text-white transition-colors" size={22} />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Course Curriculum */}
      <section id="curriculum" className="py-12 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-16 sm:mb-20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block bg-[#0092B8]/10 text-[#0092B8] px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest mb-4">
                Professional Roadmap
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
                Complete <span className="text-[#0092B8]">Course Curriculum</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                A comprehensive 3-month journey from basics to advanced professional development. 
                Click on any category to see the detailed topics we cover.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Category Selection (Desktop) / Accordion (Mobile) */}
              <div className="lg:col-span-5 space-y-4">
                {detailedCurriculum.map((item) => (
                  <motion.div
                    key={item.category}
                    className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 ${
                      expandedCategory === item.category
                        ? "bg-white border-[#0092B8] shadow-xl scale-[1.02]"
                        : "bg-gray-50 border-transparent hover:border-gray-200"
                    }`}
                    onClick={() => setExpandedCategory(expandedCategory === item.category ? null : item.category)}
                    whileHover={{ x: 10 }}
                  >
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                        expandedCategory === item.category ? "bg-[#0092B8] text-white" : "bg-white text-[#0092B8]"
                      }`}>
                        <item.icon size={28} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-[#0092B8] uppercase tracking-wider">{item.weeks}</span>
                          <ChevronRight className={`transition-transform duration-300 ${expandedCategory === item.category ? "rotate-90" : ""}`} size={18} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{item.category}</h3>
                      </div>
                    </div>

                    {/* Mobile Detailed View */}
                    <AnimatePresence>
                      {expandedCategory === item.category && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="lg:hidden overflow-hidden"
                        >
                          <div className="pt-6 mt-6 border-t border-gray-100 space-y-6">
                            {item.topics.map((topic, idx) => (
                              <div key={idx}>
                                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 bg-[#0092B8] rounded-full" />
                                  {topic.title}
                                </h4>
                                <ul className="grid grid-cols-1 gap-2">
                                  {topic.details.map((detail, dIdx) => (
                                    <li key={dIdx} className="flex items-start gap-2 text-gray-600 text-sm">
                                      <CheckCircle2 className="text-green-500 mt-0.5 flex-shrink-0" size={14} />
                                      {detail}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>

              {/* Desktop Detailed View */}
              <div className="hidden lg:block lg:col-span-7 bg-white rounded-3xl border-2 border-gray-100 p-10 shadow-2xl min-h-[600px] sticky top-24">
                <AnimatePresence mode="wait">
                  {expandedCategory ? (
                    <motion.div
                      key={expandedCategory}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-8"
                    >
                      <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                        <div>
                          <h3 className="text-3xl font-black text-gray-900 mb-2">{expandedCategory}</h3>
                          <p className="text-gray-500">{detailedCurriculum.find(c => c.category === expandedCategory)?.description}</p>
                        </div>
                        <div className="bg-[#0092B8]/10 text-[#0092B8] px-4 py-2 rounded-lg font-bold">
                          {detailedCurriculum.find(c => c.category === expandedCategory)?.weeks}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-x-8 gap-y-10">
                        {detailedCurriculum.find(c => c.category === expandedCategory)?.topics.map((topic, idx) => (
                          <div key={idx} className="space-y-4">
                            <h4 className="text-lg font-bold text-gray-900 flex items-center gap-3">
                              <span className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-sm text-[#0092B8] border border-gray-100">
                                {idx + 1}
                              </span>
                              {topic.title}
                            </h4>
                            <ul className="space-y-2.5">
                              {topic.details.map((detail, dIdx) => (
                                <li key={dIdx} className="flex items-start gap-3 text-gray-600 group">
                                  <CheckCircle2 className="text-green-500 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" size={16} />
                                  <span className="leading-tight">{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-between">
                         <div className="flex items-center gap-4">
                            <div className="flex -space-x-3">
                               {[1,2,3,4].map(i => (
                                 <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-cyan-100 flex items-center justify-center text-[10px] font-bold text-cyan-600">Student</div>
                               ))}
                            </div>
                            <span className="text-sm font-medium text-gray-500">Join 500+ students already learning</span>
                         </div>
                         <button 
                            onClick={() => router.push("/contactus")}
                            className="bg-[#0092B8] text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-[#0092B8]/30 transition-all flex items-center gap-2"
                         >
                            Join 1 WEEK Trial
                            <ChevronRight size={18} />
                         </button>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                      <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                        <Icon icon="mdi:cursor-default-click" className="w-10 h-10" />
                      </div>
                      <p className="text-gray-400 font-medium">Select a category to view detailed topics</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section - Mobile First */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            
            <motion.div
              className="text-center mb-10 sm:mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block bg-green-100 text-green-600 px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide mb-3 sm:mb-4">
                Simple Pricing
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 sm:mb-6 px-2">
                Affordable <span className="text-green-600">Investment</span>
              </h2>
            </motion.div>

            <motion.div
              className="relative bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-white shadow-2xl"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <div className="absolute -top-3 -right-3 bg-yellow-400 text-gray-900 px-4 sm:px-6 py-2 rounded-full font-black text-xs sm:text-sm uppercase tracking-wide shadow-lg">
                Best Value
              </div>

              <div className="text-center mb-6 sm:mb-8">
                <div className="mb-3 sm:mb-4">
                  <span className="text-white/70 text-lg sm:text-xl line-through">₹80,000</span>
                  <span className="text-red-300 font-bold ml-2 text-sm sm:text-base">(Bootcamp Price)</span>
                </div>
                <div className="text-5xl sm:text-7xl font-black mb-2">₹1,499</div>
                <div className="text-xl sm:text-2xl opacity-90">per month (3 months)</div>
                 </div>

              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {[
                  "60+ Hours of Live Sessions",
                  "15+ Real-World Projects",
                  "Frontend + Backend + Mobile Apps",
                  "AI Tools Training (Copilot, ChatGPT)",
                  "DevOps & Cloud Deployment",
                  "Job Referrals + Interview Prep",
                  "Lifetime Course Access",
                  "Resume & Portfolio Building",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="flex-shrink-0" size={20} />
                    <span className="text-base sm:text-lg">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="text-center"> 
                  <motion.button
                    className="w-full sm:w-auto bg-white text-cyan-600 px-8 sm:px-10 py-4 sm:py-5 rounded-full font-black text-lg sm:text-xl hover:bg-gray-100 transition-all duration-300 shadow-xl"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push("/contactus")}
                  >
                    Join 1 WEEK Trial - Start Free Session →
                  </motion.button> 
                <p className="text-white/80 text-xs sm:text-sm mt-4">
                  No hidden charges • Pay monthly • First session FREE
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      
 

      {/* Join Free Session Float Button - Fixed and Visible */}
      <div className="fixed bottom-6 right-6 z-[9999]">
        <Link href="/contactus">
          <motion.div
            className="bg-[#0092B8] text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 cursor-pointer hover:bg-[#007A9A] transition-all duration-300"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="font-bold text-sm sm:text-lg whitespace-nowrap">Join Free Session</span>
            <div className="relative flex items-center justify-center">
              <Zap size={24} className="fill-yellow-400 text-yellow-400 animate-pulse" />
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </Link>
      </div>
    </>
  );
};

export default HomePage;