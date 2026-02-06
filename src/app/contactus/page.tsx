"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import toast, { Toaster } from "react-hot-toast";
import Footer from "../components/footer/Footer";

interface FormData {
  name: string;
  email: string;
  whatsapp: string;
}

interface Errors {
  name: string;
  email: string;
  whatsapp: string;
}

export default function Contact() {
  const formRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    whatsapp: "",
  });

  const [errors, setErrors] = useState<Errors>({
    name: "",
    email: "",
    whatsapp: "",
  });

  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Auto-scroll to form on page load
  useEffect(() => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (nameRef.current) {
      setTimeout(() => {
        nameRef.current?.focus();
      }, 500);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Prevent alphabets in WhatsApp field
    if (name === "whatsapp") {
      const numericValue = value.replace(/\D/g, "");
      setFormData((prev) => ({ ...prev, [name]: numericValue }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {
      name: "",
      email: "",
      whatsapp: "",
    };
    let isValid = true;

    // Name validation
    if (formData.name.trim() === "") {
      newErrors.name = "Please enter your name";
      isValid = false;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
      isValid = false;
    }

    // Email validation
    if (formData.email.trim() === "") {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (
      !/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email (e.g., student@gmail.com)";
      isValid = false;
    }

    // WhatsApp validation
    if (formData.whatsapp.trim() === "") {
      newErrors.whatsapp = "WhatsApp number is required";
      isValid = false;
    } else if (!/^[6-9]\d{9}$/.test(formData.whatsapp.trim())) {
      newErrors.whatsapp = "Enter valid 10-digit Indian mobile number";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call - Replace with your actual endpoint
    setTimeout(() => {
      console.log("Lead captured:", formData);
      setIsSubmitting(false);
      setShowSuccessModal(true);

      // Reset form
      setFormData({
        name: "",
        email: "",
        whatsapp: "",
      });

      setErrors({
        name: "",
        email: "",
        whatsapp: "",
      });

      toast.success("Welcome! Check your WhatsApp for next steps");
    }, 1500);
  };

  const benefits = [
    {
      icon: "mdi:video-outline",
      title: "Live Sessions Daily",
      description: "2 hours of live coding every day with real projects",
    },
    {
      icon: "mdi:account-group-outline",
      title: "Small Batch (Max 10)",
      description: "Personal attention and doubt clearing guaranteed",
    },
    {
      icon: "mdi:infinity",
      title: "Lifetime Access",
      description: "All recorded sessions + future updates free",
    },
    {
      icon: "mdi:folder-multiple-outline",
      title: "15+ Real Projects",
      description: "Portfolio-ready projects you can showcase",
    },
    {
      icon: "mdi:file-document-edit-outline",
      title: "Resume Building",
      description: "ATS-friendly resume that gets shortlisted",
    },
    {
      icon: "mdi:briefcase-outline",
      title: "Job Referrals",
      description: "Direct referrals to hiring companies",
    },
    {
      icon: "mdi:microphone-outline",
      title: "Interview Prep",
      description: "Mock interviews + HR round preparation",
    },
    {
      icon: "mdi:robot-outline",
      title: "AI Tools Training",
      description: "Master Copilot, ChatGPT, Cursor from day 1",
    },
    {
      icon: "mdi:github",
      title: "GitHub Portfolio",
      description: "Professional GitHub profile setup",
    },
    {
      icon: "mdi:web",
      title: "Live Website Deploy",
      description: "Deploy your projects live on internet",
    },
    {
      icon: "mdi:google-play",
      title: "Playstore Publishing",
      description: "Publish your app on Google Play",
    },
    {
      icon: "mdi:shield-lock-outline",
      title: "Security Best Practices",
      description: "Learn SSL, authentication, data protection",
    },
  ];

  return (
    <div className="min-h-screen bg-white pt-[55px] md:pt-[105px]">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          success: {
            style: {
              background: "#10B981",
              color: "#fff",
              padding: "16px",
              borderRadius: "8px",
              fontWeight: "500",
            },
          },
          error: {
            style: {
              background: "#EF4444",
              color: "#fff",
              padding: "16px",
              borderRadius: "8px",
              fontWeight: "500",
            },
          },
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-block mb-4">
            <span className="bg-[#FFF3E0] text-[#FF9800] px-4 py-2 rounded-full text-sm font-semibold border border-[#FFE0B2]">
              🎯 7 Days Free Trial - Limited Seats Available
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#1C252E] mb-4 leading-tight">
            Become a Hired Developer
          </h1>
          
          <p className="text-xl md:text-2xl text-[#0092B8] font-semibold mb-4">
            Learn Frontend, Backend, App Development, AI Tools & DevOps
          </p>
          
          <p className="text-base md:text-lg text-[#637381] mb-6">
            Live sessions • Real projects • Job referrals • Interview prep
          </p>

          {/* Pricing */}
          <div className="bg-[#F4F6F8] rounded-2xl p-6 max-w-2xl mx-auto mb-8 border border-[#DFE3E8]">
            <p className="text-[#637381] text-base mb-2">
              After 7 days free trial, continue for just
            </p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-[#919EAB] line-through text-2xl">₹4,999</span>
              <span className="text-5xl font-bold text-[#1C252E]">₹1,499</span>
              <span className="text-[#637381] text-xl">/month</span>
            </div>
            <p className="text-[#0092B8] mt-3 font-medium">
              1-hour live session daily + Doubt clearing after every class
            </p>
          </div>
        </motion.div>

        {/* Form Section */}
        <motion.div
          ref={formRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-[#DFE3E8]">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[#E3F5FF] rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon icon="mdi:rocket-launch-outline" className="w-8 h-8 text-[#0092B8]" />
              </div>
              <h2 className="text-3xl font-bold text-[#1C252E] mb-2">
                Start Your 7-Day Free Trial
              </h2>
              <p className="text-[#637381]">
                Join Fast students already learning with us
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-[#1C252E]">
                  Full Name <span className="text-[#FF5630]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    <Icon
                      icon="mdi:account-outline"
                      className="w-5 h-5 text-[#637381]"
                    />
                  </div>
                  <input
                    type="text"
                    name="name"
                    ref={nameRef}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full pl-12 pr-4 py-3.5 bg-[#F4F6F8] border-2 rounded-lg text-[#1C252E] placeholder-[#919EAB] focus:outline-none focus:bg-white transition-all duration-200 ${
                      errors.name
                        ? "border-[#FF5630] focus:border-[#FF5630]"
                        : "border-transparent focus:border-[#0092B8]"
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="text-[#FF5630] text-sm flex items-center gap-1">
                    <Icon icon="mdi:alert-circle-outline" className="w-4 h-4" />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-[#1C252E]">
                  Email Address <span className="text-[#FF5630]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    <Icon
                      icon="mdi:email-outline"
                      className="w-5 h-5 text-[#637381]"
                    />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@gmail.com"
                    className={`w-full pl-12 pr-4 py-3.5 bg-[#F4F6F8] border-2 rounded-lg text-[#1C252E] placeholder-[#919EAB] focus:outline-none focus:bg-white transition-all duration-200 ${
                      errors.email
                        ? "border-[#FF5630] focus:border-[#FF5630]"
                        : "border-transparent focus:border-[#0092B8]"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-[#FF5630] text-sm flex items-center gap-1">
                    <Icon icon="mdi:alert-circle-outline" className="w-4 h-4" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* WhatsApp Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-[#1C252E]">
                  WhatsApp Number <span className="text-[#FF5630]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                    <Icon
                      icon="mdi:whatsapp"
                      className="w-5 h-5 text-[#25D366]"
                    />
                    <span className="text-[#637381] font-medium">+91</span>
                  </div>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="9876543210"
                    maxLength={10}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    className={`w-full pl-24 pr-4 py-3.5 bg-[#F4F6F8] border-2 rounded-lg text-[#1C252E] placeholder-[#919EAB] focus:outline-none focus:bg-white transition-all duration-200 ${
                      errors.whatsapp
                        ? "border-[#FF5630] focus:border-[#FF5630]"
                        : "border-transparent focus:border-[#0092B8]"
                    }`}
                  />
                </div>
                {errors.whatsapp && (
                  <p className="text-[#FF5630] text-sm flex items-center gap-1">
                    <Icon icon="mdi:alert-circle-outline" className="w-4 h-4" />
                    {errors.whatsapp}
                  </p>
                )}
                <p className="text-xs text-[#637381]">
                  We&apos;ll send class details on WhatsApp
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#0092B8] hover:bg-[#007A9A] text-white py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
              >
                {isSubmitting ? (
                  <>
                    <Icon
                      icon="mdi:loading"
                      className="w-5 h-5 animate-spin"
                    />
                    Submitting...
                  </>
                ) : (
                  <>
                    Start My Free Trial
                    <Icon icon="mdi:arrow-right" className="w-5 h-5" />
                  </>
                )}
              </button>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#DFE3E8]">
                <div className="text-center">
                  <Icon icon="mdi:shield-check-outline" className="w-7 h-7 text-[#0092B8] mx-auto mb-1" />
                  <p className="text-xs text-[#637381] font-medium">Secure</p>
                </div>
                <div className="text-center">
                  <Icon icon="mdi:clock-fast" className="w-7 h-7 text-[#0092B8] mx-auto mb-1" />
                  <p className="text-xs text-[#637381] font-medium">Instant Access</p>
                </div>
                <div className="text-center">
                  <Icon icon="mdi:credit-card-off-outline" className="w-7 h-7 text-[#0092B8] mx-auto mb-1" />
                  <p className="text-xs text-[#637381] font-medium">No Card</p>
                </div>
              </div>
            </form>
          </div>
        </motion.div>

        {/* What You'll Get Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1C252E] mb-3">
              What You&apos;ll Get
            </h2>
            <p className="text-lg text-[#637381]">
              Everything you need to become a professional developer
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
                className="bg-white hover:bg-[#F9FAFB] rounded-xl p-6 border border-[#DFE3E8] transition-all duration-200 hover:shadow-md"
              >
                <div className="w-12 h-12 bg-[#E3F5FF] rounded-lg flex items-center justify-center mb-4">
                  <Icon icon={benefit.icon} className="w-6 h-6 text-[#0092B8]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1C252E] mb-2">
                  {benefit.title}
                </h3>
                <p className="text-[#637381] text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1C252E] mb-3">
              Complete Tech Stack
            </h2>
            <p className="text-lg text-[#637381]">
              Master everything from basics to advanced
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Frontend */}
            <div className="bg-white border border-[#DFE3E8] rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#E3F5FF] rounded-lg flex items-center justify-center">
                  <Icon icon="mdi:monitor-dashboard" className="w-6 h-6 text-[#0092B8]" />
                </div>
                <h3 className="text-xl font-bold text-[#0092B8]">
                  Frontend Development
                </h3>
              </div>
              <ul className="space-y-3">
                {[
                  "HTML5, CSS3, JavaScript ES6+",
                  "React.js + Next.js",
                  "Tailwind CSS + Material UI",
                  "Responsive Design + Mobile First",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#637381]">
                    <Icon icon="mdi:check-circle" className="w-5 h-5 text-[#0092B8] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Backend */}
            <div className="bg-white border border-[#DFE3E8] rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#E3F5FF] rounded-lg flex items-center justify-center">
                  <Icon icon="mdi:server" className="w-6 h-6 text-[#0092B8]" />
                </div>
                <h3 className="text-xl font-bold text-[#0092B8]">
                  Backend Development
                </h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Node.js + Express.js",
                  "MongoDB + PostgreSQL",
                  "RESTful APIs + GraphQL",
                  "Authentication + Authorization",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#637381]">
                    <Icon icon="mdi:check-circle" className="w-5 h-5 text-[#0092B8] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* App Development */}
            <div className="bg-white border border-[#DFE3E8] rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#E3F5FF] rounded-lg flex items-center justify-center">
                  <Icon icon="mdi:cellphone" className="w-6 h-6 text-[#0092B8]" />
                </div>
                <h3 className="text-xl font-bold text-[#0092B8]">
                  App Development
                </h3>
              </div>
              <ul className="space-y-3">
                {[
                  "React Native Fundamentals",
                  "iOS + Android Apps",
                  "App Store Publishing",
                  "Push Notifications + Maps",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#637381]">
                    <Icon icon="mdi:check-circle" className="w-5 h-5 text-[#0092B8] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* DevOps + AI */}
            <div className="bg-white border border-[#DFE3E8] rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#E3F5FF] rounded-lg flex items-center justify-center">
                  <Icon icon="mdi:cloud-cog-outline" className="w-6 h-6 text-[#0092B8]" />
                </div>
                <h3 className="text-xl font-bold text-[#0092B8]">
                  DevOps + AI Tools
                </h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Git + GitHub Mastery",
                  "Docker + Kubernetes Basics",
                  "AWS/Azure Cloud Deploy",
                  "ChatGPT, Copilot, Cursor AI",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#637381]">
                    <Icon icon="mdi:check-circle" className="w-5 h-5 text-[#0092B8] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

      

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-[#E3F5FF] border border-[#B3E0F2] rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C252E] mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-[#637381] mb-8">
            Join now and get instant access to all course materials
          </p>
          <button
            onClick={() => {
              formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
              setTimeout(() => nameRef.current?.focus(), 500);
            }}
            className="bg-[#0092B8] hover:bg-[#007A9A] text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-200 shadow-sm inline-flex items-center gap-2"
          >
            Claim Your Free Trial
            <Icon icon="mdi:arrow-right" className="w-5 h-5" />
          </button>
          <p className="text-[#637381] mt-6">
            ⏱️ Only 10 students in batch - Limited seats available!
          </p>
        </motion.div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-8 md:p-10 max-w-lg w-full text-center shadow-2xl"
          >
            <div className="w-20 h-20 bg-[#D4EDDA] rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon icon="mdi:check-bold" className="w-10 h-10 text-[#28A745]" />
            </div>

            <h3 className="text-3xl font-bold text-[#1C252E] mb-4">
              Welcome Aboard!
            </h3>
            
            <p className="text-lg text-[#637381] mb-6 leading-relaxed">
              Congratulations on taking the first step towards becoming a professional developer!
            </p>

            <div className="bg-[#F4F6F8] rounded-xl p-6 mb-6 text-left">
              <h4 className="font-semibold text-[#1C252E] mb-3">What happens next?</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-[#637381]">
                  <Icon icon="mdi:whatsapp" className="w-5 h-5 text-[#25D366] flex-shrink-0 mt-0.5" />
                  <span>You&apos;ll receive class details on WhatsApp in 5 minutes</span>
                </li>
                <li className="flex items-start gap-3 text-[#637381]">
                  <Icon icon="mdi:email-outline" className="w-5 h-5 text-[#0092B8] flex-shrink-0 mt-0.5" />
                  <span>Check your email for course materials & schedule</span>
                </li>
                <li className="flex items-start gap-3 text-[#637381]">
                  <Icon icon="mdi:video-outline" className="w-5 h-5 text-[#FF5630] flex-shrink-0 mt-0.5" />
                  <span>Join your first live session today!</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#FFF3E0] border border-[#FFE0B2] rounded-lg p-4 mb-6">
              <p className="text-[#FF9800] font-semibold flex items-center justify-center gap-2">
                <Icon icon="mdi:clock-outline" className="w-5 h-5" />
                Your 7-day free trial starts now!
              </p>
            </div>

            <button
              onClick={() => setShowSuccessModal(false)}
              className="bg-[#0092B8] hover:bg-[#007A9A] text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 w-full"
            >
              Got It - Let&apos;s Start Learning!
            </button>
          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  );
}