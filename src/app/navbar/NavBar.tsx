"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

interface AnimatedLogoProps {
  size?: "default" | "mobile";
}

const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ size = "default" }) => {
  const [showSlogan, setShowSlogan] = useState(false);

  // Cycle every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setShowSlogan((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const logoLetters = [
    { char: "D", color: "#4285F4" },
    { char: "i", color: "#EA4335" },
    { char: "g", color: "#FBBC04" },
    { char: "i", color: "#4285F4" },
    { char: "e", color: "#34A853" },
    { char: "n", color: "#EA4335" },
    { char: "t", color: "#FBBC04" },
    { char: "e", color: "#34A853" },
  ];

  const sloganWords = ["Where", "Freshers", "Become", "Developers"];

  const sizes: Record<"default" | "mobile", { fontSize: string; height: string; sloganSize: string }> = {
    default: {
      fontSize: "text-3xl",
      height: "h-[60px]",
      sloganSize: "text-base",
    },
    mobile: {
      fontSize: "text-2xl",
      height: "h-[48px]",
      sloganSize: "text-xs",
    },
  };

  const currentSize = sizes[size];

  return (
    <div className={`${currentSize.height} flex items-center justify-center relative overflow-hidden`} style={{ minWidth: size === "default" ? "280px" : "200px" }}>
      <AnimatePresence mode="wait">
        {!showSlogan ? (
          // DIGIENTE
          <motion.div
            key="logo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`${currentSize.fontSize} font-bold tracking-tight select-none flex`}
          >
            {logoLetters.map((letter, i) => (
              <motion.span
                key={`logo-${i}`}
                initial={{ opacity: 0, y: -20, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: 20, rotateX: 90, scale: 0.5 }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{ color: letter.color }}
              >
                {letter.char}
              </motion.span>
            ))}
          </motion.div>
        ) : (
          // SLOGAN
          <motion.div
            key="slogan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`${currentSize.sloganSize} font-semibold tracking-wide select-none flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center`}
            style={{ maxWidth: size === "default" ? "280px" : "200px" }}
          >
            {sloganWords.map((word, wordIndex) => (
              <motion.span
                key={`word-${wordIndex}`}
                className="inline-flex"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: wordIndex * 0.08, duration: 0.3 }}
              >
                {word.split("").map((char, charIndex) => (
                  <motion.span
                    key={`char-${wordIndex}-${charIndex}`}
                    initial={{ opacity: 0, y: 20, rotateX: 90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -20, rotateX: -90, scale: 0.5 }}
                    transition={{
                      duration: 0.4,
                      delay: (wordIndex * 0.15) + (charIndex * 0.03),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                    style={{
                      color: ["#4285F4", "#EA4335", "#FBBC04", "#34A853"][wordIndex % 4],
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
                {wordIndex < sloganWords.length - 1 && <span className="mx-0.5">&nbsp;</span>}
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isMobileMenuOpen && !target.closest(".mobile-menu-container")) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const menuItems = [
    { href: "/", label: "Home" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About Us" },
    { href: "/contactus", label: "Contact Us" },
  ];

  return (
    <div className="relative">
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200"
            : "bg-white shadow-sm border-b border-gray-100"
        }`}
      >
        <div className="max-w-7xl mx-auto py-3 md:py-4 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="relative group hover:opacity-90 transition-opacity duration-200"
            aria-label="Digiente Home"
          >
            <div className="hidden lg:block">
              <AnimatedLogo size="default" />
            </div>
            <div className="lg:hidden">
              <AnimatedLogo size="mobile" />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="text-gray-800 hover:text-blue-600 transition-all duration-200 font-medium text-sm relative group"
              >
                {item.label}
                <motion.span
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-green-500"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="lg:hidden mobile-menu-container">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg hover:bg-gray-100 transition-all duration-200"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-6 w-6 text-gray-800" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-6 w-6 text-gray-800" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Spacer to prevent content jump */}
      <div className="h-[72px] md:h-[80px]" />

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed top-[72px] left-0 right-0 z-40 bg-white/98 backdrop-blur-md shadow-xl border-b border-gray-200 mobile-menu-container overflow-hidden"
          >
            <div className="py-4 px-4 space-y-1 max-w-md mx-auto">
              {menuItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    className="block text-gray-800 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 py-3 px-4 rounded-lg font-medium text-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;