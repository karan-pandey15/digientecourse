"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Footer from "../components/footer/Footer";
import Link from "next/link";
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Calendar,
  TrendingUp,
  Users,
  Target,
  Award,
  Heart,
  CheckCircle,
  XCircle,
  ArrowRight,
  Download,
  Mail,
  Linkedin,
  Phone,
} from "lucide-react";
import Image from "next/image";

interface TimelineEvent {
  year: string;
  title: string;
  location: string;
  description: string;
  type: "education" | "training" | "work" | "milestone";
  highlight?: boolean;
}

interface ComparisonItem {
  category: string;
  bootcamp: string;
  youtube: string;
  digiente: string;
}

const AboutUs = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const timeline: TimelineEvent[] = [
    {
      year: "2020-2023",
      title: "BCA from Prayagraj University",
      location: "Prayagraj, UP",
      description: "Learned HTML, CSS, JavaScript, React during college. Built foundation in web development.",
      type: "education",
    },
    {
      year: "2022-2023",
      title: "Ducat Training (6 Months)",
      location: "Noida",
      description: "Paid ₹30,000 + ₹60,000 (rent, food, travel). Realized they taught what I already knew in college. Felt my money was wasted.",
      type: "training",
      highlight: true,
    },
    {
      year: "2023",
      title: "Internship at CodeXcelerate IT Consultancy",
      location: "Remote via LinkedIn",
      description: "3-month internship. Got real hands-on experience building actual projects. This is where real learning started.",
      type: "work",
    },
    {
      year: "2023-2024",
      title: "Software Engineer at RuLoans",
      location: "Found via Apna Job Portal",
      description: "Worked 1.3 years. Built production React apps handling real users and transactions. Learned industry-standard practices.",
      type: "work",
    },
    {
      year: "2024-2025",
      title: "ITDOSE Infosystems",
      location: "Software Development",
      description: "Continued building React applications. Sharpened skills in state management, API integration, and scalable architecture.",
      type: "work",
    },
    {
      year: "2025",
      title: "CETPA Infotech",
      location: "Higher Package Offer",
      description: "Joined with 2+ years experience. Discovered they sell ₹40,000 bootcamps with fake promises. Left immediately — couldn't be part of the scam.",
      type: "work",
      highlight: true,
    },
    {
      year: "2025-Present",
      title: "Tachmons IT Solution (Current)",
      location: "Software Engineer",
      description: "Currently working here. Building real React + AI-powered apps. Using GitHub Copilot, Cursor, ChatGPT daily in production.",
      type: "work",
    },
    {
      year: "2026",
      title: "Digiente Launched",
      location: "Lucknow, UP",
      description: "Started teaching freshers the REAL way — small batches, industry tools, affordable price. Mission: Help 100 freshers land their first job in 2026.",
      type: "milestone",
      highlight: true,
    },
  ];

  const comparison: ComparisonItem[] = [
    { category: "Price", bootcamp: "₹30,000–50,000", youtube: "Free (but messy)", digiente: "₹1,500/month" },
    { category: "Batch Size", bootcamp: "100+ students", youtube: "You're alone", digiente: "Max 10 students" },
    { category: "Teaching Style", bootcamp: "Slides & theory", youtube: "Random videos", digiente: "Real work experience" },
    { category: "Doubt Clearing", bootcamp: "Once a week (if lucky)", youtube: "Comment section", digiente: "1 hour after every class" },
    { category: "AI Tools", bootcamp: "Not taught", youtube: "Rarely covered", digiente: "GitHub Copilot, Cursor, ChatGPT" },
    { category: "Job Support", bootcamp: "Fake promises", youtube: "Zero", digiente: "Resume, interviews, referrals" },
  ];

  const proofDocs = [
    { title: "CETPA Offer Letter", file: "/image/cetpaoffer.png", type: "Offer Letter " },
    { title: "ITDOSE Joining (Welcome) Mail", file: "/image/WhatsApp Image 2026-02-06 at 12.54.55 PM.jpeg", type: "Mail" },
    { title: "RuLoans Experience Letter", file: "/image/ruloansoffer.png", type: "Experience" },
    { title: "CodeXcelerate Experience Letter ", file: "/image/internshipkaran.png", type: "Experience" },
    { title: "Ducat 6-Month Certificate", file: "/image/mernstacktrainging.png", type: "Certificate" },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* ═══════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-[#E6F7FF] pt-20">
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#0092B8] rounded-full opacity-5 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#0092B8] rounded-full opacity-5 blur-3xl" />

        <motion.div style={{ opacity, scale }} className="relative z-10 max-w-6xl mx-auto px-5 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#0092B8]/10 border border-[#0092B8]/20 rounded-full px-5 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-[#0092B8] rounded-full animate-pulse" />
            <span className="text-[#0092B8] text-sm font-semibold">3+ Years Real Industry Experience</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-black mb-6 leading-tight"
          >
            Not a Teacher.<br />
            <span className="text-[#0092B8]">A Working Software Engineer.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-xl text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed"
          >
            I&apos;m <strong>Karan Pandey</strong>, and I teach React + AI to small batches of 10 students — because I&apos;ve been exactly where you are.
            I wasted ₹30,000 on a bootcamp that taught me nothing. Now I&apos;m here to make sure you don&apos;t make the same mistake.
          </motion.p>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="relative w-48 h-48 mx-auto mb-8"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#0092B8] to-blue-500 rounded-full blur-xl opacity-30" />
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <Image src="/image/karanphoto.jpg" alt="Karan Pandey" fill className="object-cover" />
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-8 text-left"
          >
            {[
              { icon: <Briefcase size={20} />, label: "3+ Years", sub: "Industry Experience" },
              { icon: <Users size={20} />, label: "Max 10", sub: "Students Per Batch" },
              { icon: <Target size={20} />, label: "₹1,500", sub: "Only Per Month" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#0092B8]/10 flex items-center justify-center text-[#0092B8]">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold text-black">{stat.label}</p>
                  <p className="text-sm text-gray-600">{stat.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          MY STORY SECTION
          ═══════════════════════════════════════════ */}
      <section className="py-24 px-5 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-[#0092B8]/10 text-[#0092B8] text-sm font-semibold rounded-full mb-4">
            My Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            From Fresher to <span className="text-[#0092B8]">Industry Professional</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I&apos;ve walked the exact path you&apos;re about to walk. Here&apos;s my honest story — the good, the bad, and the lessons learned.
          </p>
        </motion.div>

        {/* Story Paragraphs */}
        <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-50 border-l-4 border-[#0092B8] p-6 rounded-r-xl"
          >
            <h3 className="text-2xl font-bold text-black mb-3 flex items-center gap-2">
              <GraduationCap className="text-[#0092B8]" size={28} />
              Where It Started — College Days
            </h3>
            <p>
              I completed my <strong>BCA from Prayagraj University in 2023</strong>. During college, I learned HTML, CSS, JavaScript, and React.
              I thought I was ready for the industry. Spoiler: I wasn&apos;t.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl"
          >
            <h3 className="text-2xl font-bold text-black mb-3 flex items-center gap-2">
              <XCircle className="text-red-500" size={28} />
              The Ducat Mistake — ₹90,000 Down the Drain
            </h3>
            <p>
              I moved to Noida and joined <strong>Ducat</strong>. Paid <strong>₹30,000</strong> for a 6-month training program. Spent another{" "}
              <strong>₹10,000/month on rent, food, and travel</strong> — that&apos;s <strong>₹60,000 more</strong>.
            </p>
            <p className="mt-3 font-semibold text-red-700">
              Here&apos;s the kicker: they taught me exactly what I already learned in college. Same content. Same outdated projects. I felt cheated.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-xl"
          >
            <h3 className="text-2xl font-bold text-black mb-3 flex items-center gap-2">
              <CheckCircle className="text-green-500" size={28} />
              The Turning Point — Real Work Begins
            </h3>
            <p>
              Through LinkedIn, I landed a <strong>3-month internship at CodeXcelerate IT Consultancy</strong>. This is where I actually started learning.
              Real projects. Real deadlines. Real problem-solving.
            </p>
            <p className="mt-3">
              After that, I found a job at <strong>RuLoans</strong> via Apna Job Portal. Worked there for <strong>1.3 years</strong>, building React apps
              that handled real users and transactions. This was my real education.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-blue-50 border-l-4 border-[#0092B8] p-6 rounded-r-xl"
          >
            <h3 className="text-2xl font-bold text-black mb-3 flex items-center gap-2">
              <TrendingUp className="text-[#0092B8]" size={28} />
              Career Growth — ITDOSE, CETPA, and the Revelation
            </h3>
            <p>
              I moved to <strong>ITDOSE Infosystems</strong>, then got a better offer from <strong>CETPA Infotech</strong>. By this time, I had{" "}
              <strong>2+ years of experience</strong>.
            </p>
            <p className="mt-3 font-semibold text-red-700">
              At CETPA, I discovered something shocking: they were selling ₹40,000 bootcamps to freshers with fake job promises — the exact scam I fell for at
              Ducat. I quit immediately. I couldn&apos;t be part of that.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-[#0092B8]/5 border-l-4 border-[#0092B8] p-6 rounded-r-xl"
          >
            <h3 className="text-2xl font-bold text-black mb-3 flex items-center gap-2">
              <Heart className="text-[#0092B8]" size={28} />
              Why Digiente Exists
            </h3>
            <p>
              I joined <strong>Tachmons IT Solution</strong> where I currently work as a Software Engineer. Every day, I use <strong>React, AI tools like
              GitHub Copilot, Cursor, and ChatGPT</strong> to build production apps.
            </p>
            <p className="mt-3">
              And that&apos;s when I realized: <strong>I have to share this knowledge</strong>. Freshers are getting scammed by bootcamps every single day.
              They deserve better.
            </p>
            <p className="mt-3 text-xl font-bold text-[#0092B8]">
              That&apos;s why Digiente exists — to teach only 10 students at a time, the REAL way, at a price that actually makes sense.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          TIMELINE
          ═══════════════════════════════════════════ */}
      <section className="py-24 px-5 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 bg-[#0092B8]/10 text-[#0092B8] text-sm font-semibold rounded-full mb-4">Timeline</span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              My <span className="text-[#0092B8]">Journey</span> in Detail
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-[#0092B8] via-blue-400 to-[#0092B8]" />

            {timeline.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative pl-20 pb-12 last:pb-0"
              >
                {/* Dot */}
                <div
                  className={`absolute left-5 w-8 h-8 rounded-full border-4 flex items-center justify-center ${
                    event.highlight ? "bg-[#0092B8] border-white shadow-lg" : "bg-white border-[#0092B8]"
                  }`}
                >
                  {event.highlight && <span className="text-white text-xs font-bold">!</span>}
                </div>

                {/* Card */}
                <div
                  className={`p-6 rounded-xl border-2 transition-all duration-300 hover:shadow-xl ${
                    event.highlight
                      ? "bg-gradient-to-br from-[#0092B8]/10 to-blue-50 border-[#0092B8]"
                      : "bg-white border-gray-200 hover:border-[#0092B8]"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar size={16} className="text-[#0092B8]" />
                    <span className="text-sm font-semibold text-[#0092B8]">{event.year}</span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-1">{event.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                    <MapPin size={14} />
                    {event.location}
                  </div>
                  <p className="text-gray-700 leading-relaxed">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          PROOF SECTION
          ═══════════════════════════════════════════ */}
      <section className="py-24 px-5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 bg-[#0092B8]/10 text-[#0092B8] text-sm font-semibold rounded-full mb-4">Proof</span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Don&apos;t Just <span className="text-[#0092B8]">Trust My Words</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Here are the actual documents — experience letters, offer letters, joining mails, and certificates. Download and verify yourself.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {proofDocs.map((doc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-[#0092B8] hover:shadow-2xl transition-all duration-300"
              >
                {/* Image preview */}
                <div className="relative h-64 bg-gray-100 overflow-hidden">
                  <Image src={doc.file} alt={doc.title} fill className="object-contain p-4 group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 bg-[#0092B8] text-white text-xs font-semibold rounded-full">{doc.type}</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-black mb-3">{doc.title}</h3>
                  <a
                    href={doc.file}
                    download
                    className="flex items-center justify-center gap-2 w-full bg-[#0092B8] hover:bg-[#007a9a] text-white font-semibold py-2.5 rounded-lg transition-colors duration-200"
                  >
                    <Download size={18} />
                    Download
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          COMPARISON TABLE
          ═══════════════════════════════════════════ */}
      <section className="py-24 px-5 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 bg-[#0092B8]/10 text-[#0092B8] text-sm font-semibold rounded-full mb-4">Comparison</span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Why <span className="text-[#0092B8]">Digiente</span> Is Different
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Honest comparison — no fluff, just facts.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-x-auto"
          >
            <table className="w-full bg-white rounded-xl overflow-hidden shadow-lg border-2 border-gray-200">
              <thead className="bg-gradient-to-r from-[#0092B8] to-blue-500 text-white">
                <tr>
                  <th className="p-4 text-left font-bold">Category</th>
                  <th className="p-4 text-left font-bold">Bootcamps</th>
                  <th className="p-4 text-left font-bold">YouTube</th>
                  <th className="p-4 text-left font-bold bg-white/20">Digiente</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-semibold text-black">{row.category}</td>
                    <td className="p-4 text-gray-600">{row.bootcamp}</td>
                    <td className="p-4 text-gray-600">{row.youtube}</td>
                    <td className="p-4 font-bold text-[#0092B8]">{row.digiente}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MY MISSION
          ═══════════════════════════════════════════ */}
      <section className="py-24 px-5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-gradient-to-br from-[#0092B8]/10 via-blue-50 to-white border-2 border-[#0092B8] rounded-2xl p-10 md:p-16"
          >
            <Award size={56} className="text-[#0092B8] mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              My <span className="text-[#0092B8]">Mission</span>
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Help <strong className="text-[#0092B8]">100 freshers land their first React job in 2026</strong> — without spending ₹40,000 on bootcamps that
              teach nothing.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              I&apos;m not here to get rich. I&apos;m here because I&apos;ve been where you are — frustrated, broke, and desperate for real guidance.
            </p>
            <p className="text-lg font-semibold text-black">
              If you can&apos;t afford ₹1,500 right now, message me. We&apos;ll figure it out. Education shouldn&apos;t be a privilege.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CONTACT & CTA
          ═══════════════════════════════════════════ */}
      <section className="py-24 px-5 bg-gradient-to-br from-[#0092B8] to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Learn from<br />
              <span className="text-yellow-300">Real Industry Experience?</span>
            </h2>
            <p className="text-xl mb-10 text-blue-100">
              Join my free trial session. No credit card needed. See if my teaching style is right for you.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/contactus">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-2 bg-white text-[#0092B8] font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200"
                >
                  Join Free Trial
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link href="tel:+919569125048">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-2 border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white hover:text-[#0092B8] transition-all duration-200"
                >
                  <Phone size={20} />
                  Call Now
                </motion.button>
              </Link>
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap justify-center gap-8 text-blue-100">
              <a href="mailto:karanpandey@digiente.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={18} />
                karanpandey@digiente.com
              </a>
              <a href="tel:+919569125048" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={18} />
                +91 95691 25048
              </a>
              <a href="https://linkedin.com/in/karanpandey" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <Linkedin size={18} />
                Connect on LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;