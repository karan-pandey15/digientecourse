"use client";
  
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Globe, Star, CheckCircle2 } from "lucide-react";

interface Testimonial {
  id: number;
  company: string;
  quote: string;
  name: string;
  title: string;
  website?: string;
  gradient: string;
}

 const testimonials: Testimonial[] = [
  {
    id: 1,
    company: "Placed at TCS",
    quote:
      "I was struggling with JavaScript for months, but the way AI tools were integrated into the sessions changed everything. I built a full-stack project in 3 months and cleared the TCS interview. Deepak sir's mentorship is pure gold!",
    name: "Deepak Yadav",
    title: "Software Engineer",
    gradient: "from-blue-50 via-indigo-50 to-cyan-50",
  },
  {
    id: 2,
    company: "Full Stack Dev",
    quote:
      "Coming from a non-tech background, I was scared of coding. This course made it so simple. I published my first app on Play Store in the 10th week. Now I'm working as a Junior Dev with a 6 LPA package!",
    name: "Anjali Sharma",
    title: "Junior Web Developer",
    gradient: "from-emerald-50 via-teal-50 to-cyan-50",
  },
  {
    id: 3,
    company: "Tech Lead",
    quote:
      "The DevOps and Azure deployment part was the highlight for me. Learning how to take a project from local to a live secure URL is what most courses miss. Got 3 offers before even finishing the roadmap!",
    name: "Rohan Gupta",
    title: "Full Stack Developer",
    gradient: "from-amber-50 via-orange-50 to-yellow-50",
  },
  {
    id: 4,
    company: "Freelance Success",
    quote:
      "Mastering React Native here allowed me to take on high-paying freelance clients. The real-world projects we built are exactly what clients look for. Highly recommended for anyone wanting to be a pro!",
    name: "Priya Verma",
    title: "App Developer",
    gradient: "from-pink-50 via-rose-50 to-red-50",
  },
  {
    id: 5,
    company: "Career Switch",
    quote:
      "The small batch size (only 10 students) meant I got personal attention every day. My doubts were cleared instantly. I switched from a support role to a Developer role with a 100% salary hike.",
    name: "Sahil Khan",
    title: "Frontend Developer",
    gradient: "from-violet-50 via-purple-50 to-fuchsia-50",
  },
];

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

const avatarGradients = [
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-pink-500 to-rose-600",
  "from-violet-500 to-purple-600",
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [viewportSize, setViewportSize] = useState('sm');

  useEffect(() => {
    const checkSize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setViewportSize('sm');
      } else if (width < 1024) {
        setViewportSize('md');
      } else {
        setViewportSize('lg');
      }
    };

    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  const slidesPerView = viewportSize === 'sm' ? 1 : viewportSize === 'md' ? 2 : 3;

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < slidesPerView; i++) {
      visible.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return visible;
  };

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    setTimeout(() => setIsTransitioning(false), 300);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="mt-12 flex flex-col items-center justify-center px-4 py-6   min-h-[70vh]">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          What Our Students Say
        </h2>
        <p className="text-gray-600 text-base max-w-xl mx-auto">
          Discover why Students trust us
        </p>
      </div>

      <div className="w-[90%] max-w-5xl relative">
        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          disabled={isTransitioning}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-20 bg-white shadow-lg rounded-full p-2 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200 hover:border-transparent group"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5 text-gray-800 group-hover:text-white transition-colors" />
        </button>

        <button
          onClick={handleNext}
          disabled={isTransitioning}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-20 bg-white shadow-lg rounded-full p-2 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200 hover:border-transparent group"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5 text-gray-800 group-hover:text-white transition-colors" />
        </button>

        {/* Testimonial Grid */}
        <div className="px-6">
          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 transition-opacity duration-300 ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          >
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${currentIndex}-${index}`}
                className={`bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 p-6 sm:p-8 flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative overflow-hidden group`}
              >
                {/* Verified Badge */}
                <div className="flex items-center gap-1.5 mb-6 bg-green-50 text-green-700 px-3 py-1 rounded-full w-fit">
                  <CheckCircle2 size={14} className="fill-green-700 text-white" />
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">Verified Alumnus</span>
                </div>

                {/* Quote Icon */}
                <div className="mb-6">
                  <svg
                    className="w-10 h-10 text-cyan-500 opacity-20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                  </svg>
                </div>

                {/* Testimonial Text */}
                <div className="mb-8 flex-grow">
                  <p className="text-gray-700 text-base sm:text-lg leading-relaxed font-medium italic">
                    &quot;{testimonial.quote}&quot;
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${avatarGradients[testimonial.id - 1]} flex items-center justify-center text-white font-bold text-lg shadow-lg rotate-3 group-hover:rotate-0 transition-transform duration-300`}>
                      {getInitials(testimonial.name)}
                    </div>
                    <div>
                      <h3 className="font-black text-gray-900 text-base sm:text-lg flex items-center gap-2">
                        {testimonial.name}
                        <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                          <svg viewBox="0 0 24 24" fill="white" className="w-2.5 h-2.5">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                          </svg>
                        </div>
                      </h3>
                      <p className="text-cyan-600 text-xs sm:text-sm font-bold">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                  
                  {/* LinkedIn Icon Placeholder */}
                  <div className="text-gray-300 group-hover:text-blue-600 transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Indicator Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (isTransitioning) return;
                setIsTransitioning(true);
                setCurrentIndex(index);
                setTimeout(() => setIsTransitioning(false), 300);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 w-8 shadow-md"
                  : "bg-gray-400 hover:bg-gray-500 w-2 hover:w-4"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}