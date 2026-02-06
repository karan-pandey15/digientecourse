
"use client";

import { useEffect, useRef } from "react";
import { 
  Twitter,
  Youtube,
  Instagram,
  Linkedin,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

interface AnimatedLogoProps {
  size?: "default" | "footer";
}

const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ size = "default" }) => {
  const logoRef = useRef<HTMLDivElement | null>(null);

  const sizes = {
    default: {
      container: "w-[180px] h-[60px]",
      fontSize: "text-4xl",
    },
    footer: {
      container: "w-[170px] h-[55px]",
      fontSize: "text-4xl",
    },
  };

  const currentSize = sizes[size] || sizes.default;

  useEffect(() => {
    const handleClick = () => {
      const spans = logoRef.current?.querySelectorAll<HTMLSpanElement>(".logo-letter");
      spans?.forEach((span, index) => {
        setTimeout(() => {
          span.style.transform = "scale(1.3) rotate(360deg)";
          setTimeout(() => {
            span.style.transform = "scale(1) rotate(0deg)";
          }, 300);
        }, index * 50);
      });
    };

    const currentLogoRef = logoRef.current;
    currentLogoRef?.addEventListener("click", handleClick);
    return () => currentLogoRef?.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className={`${currentSize.container} flex items-center justify-center px-2`}>
      <div
        ref={logoRef}
        className={`${currentSize.fontSize} font-bold tracking-tight cursor-pointer select-none flex`}
      >
        <span
          className="logo-letter inline-block transition-all duration-300 hover:scale-110"
          style={{
            color: "#4285F4",
            animation: "float 1.5s ease-in-out infinite",
            animationDelay: "0s",
          }}
        >
          D
        </span>
        <span
          className="logo-letter inline-block transition-all duration-300 hover:scale-110"
          style={{
            color: "#EA4335",
            animation: "float 1.5s ease-in-out infinite",
            animationDelay: "0.05s",
          }}
        >
          i
        </span>
        <span
          className="logo-letter inline-block transition-all duration-300 hover:scale-110"
          style={{
            color: "#FBBC04",
            animation: "float 1.5s ease-in-out infinite",
            animationDelay: "0.1s",
          }}
        >
          g
        </span>
        <span
          className="logo-letter inline-block transition-all duration-300 hover:scale-110"
          style={{
            color: "#4285F4",
            animation: "float 1.5s ease-in-out infinite",
            animationDelay: "0.15s",
          }}
        >
          i
        </span>
        <span
          className="logo-letter inline-block transition-all duration-300 hover:scale-110"
          style={{
            color: "#34A853",
            animation: "float 1.5s ease-in-out infinite",
            animationDelay: "0.2s",
          }}
        >
          e
        </span>
        <span
          className="logo-letter inline-block transition-all duration-300 hover:scale-110"
          style={{
            color: "#EA4335",
            animation: "float 1.5s ease-in-out infinite",
            animationDelay: "0.25s",
          }}
        >
          n
        </span>
        <span
          className="logo-letter inline-block transition-all duration-300 hover:scale-110"
          style={{
            color: "#FBBC04",
            animation: "float 1.5s ease-in-out infinite",
            animationDelay: "0.3s",
          }}
        >
          t
        </span>
        <span
          className="logo-letter inline-block transition-all duration-300 hover:scale-110"
          style={{
            color: "#34A853",
            animation: "float 1.5s ease-in-out infinite",
            animationDelay: "0.35s",
          }}
        >
          e
        </span>
      </div>
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-3px);
          }
        }
      `}</style>
    </div>
  );
};

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear(); // Dynamic year

  return (
    <footer className="bg-black text-white">
      {/* Main Footer Content */}
      <div className="px-6 pt-[40px] pb-[10px] lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Top Section - Logo and Social */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-12 mb-12">
            {/* Left Side - Logo and Contact Info */}
            <div className="flex-shrink-0 lg:w-[30%]">
              {/* Logo */}
              <div className="mb-6">
                <AnimatedLogo size="footer" />
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                {/* Phone Numbers */}
                <div className="flex items-center space-x-3 text-white">
                  <Phone className="h-4 w-4 text-white flex-shrink-0" />
                  <div className="text-sm">
                    <a
                      href="tel:+919569125048"
                      className="hover:text-gray-300 transition-colors duration-300 cursor-pointer"
                    >
                      +91 9569125048
                    </a>
                  </div>
                </div>

            

                {/* Email */}
                <div className="flex items-center space-x-3 text-white">
                  <Mail className="h-4 w-4 text-white flex-shrink-0" />
                  <div className="text-sm">
                    <a
                      href="mailto:contact@digiente.com"
                      className="hover:text-gray-300 transition-colors duration-300 cursor-pointer"
                    >
                      support@digiente.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-3 text-white">
                  <MapPin className="h-4 w-4 text-white flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <div>
                     GALAXY BUSINESS PARK, Block A, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Social Section */}
            <div className="lg:w-[70%]">
              <div className="text-xs font-semibold tracking-wider text-gray-400 mb-4">
                SOCIAL
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white mb-6">
                  Follow us for the latest updates
                </h2>

                {/* Social Links - Always Horizontal */}
                <div className="flex items-center justify-start gap-4 sm:gap-6 overflow-x-auto pb-2">
              
                  {/* LinkedIn - Blue #0A66C2 */}
                  <a
                    href="http://www.linkedin.com/in/digiente"
                    className="flex flex-col items-center text-[#0A66C2] lg:text-white lg:hover:text-[#0A66C2] transition-colors duration-300 group p-3 rounded-lg lg:hover:bg-gray-800 flex-shrink-0"
                    aria-label="Follow digiente on LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-7 w-7 sm:h-8 sm:w-8 group-hover:scale-110 transition-transform duration-300 mb-2" />
                    <div className="text-center">
                      <div className="text-xs text-gray-400 uppercase tracking-wider">
                        LinkedIn
                      </div>
                      <div className="text-sm font-medium whitespace-nowrap text-white">
                        digiente
                      </div>
                    </div>
                  </a>
  {/* YouTube - Red #FF0000 */}
                  <a
                    href="https://youtube.com/@digiente"
                    className="flex flex-col items-center text-[#FF0000] lg:text-white lg:hover:text-[#FF0000] transition-colors duration-300 group p-3 rounded-lg lg:hover:bg-gray-800 flex-shrink-0"
                    aria-label="Follow digiente on YouTube"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Youtube className="h-7 w-7 sm:h-8 sm:w-8 group-hover:scale-110 transition-transform duration-300 mb-2" />
                    <div className="text-center">
                      <div className="text-xs text-gray-400 uppercase tracking-wider">
                        YouTube
                      </div>
                      <div className="text-sm font-medium whitespace-nowrap text-white">
                        digiente
                      </div>
                    </div>
                  </a>
                  {/* Instagram - Gradient Pink/Purple #E4405F */}
                  <a
                    href="https://instagram.com/digiente_"
                    className="flex flex-col items-center text-[#E4405F] lg:text-white lg:hover:text-[#E4405F] transition-colors duration-300 group p-3 rounded-lg lg:hover:bg-gray-800 flex-shrink-0"
                    aria-label="Follow digiente on Instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram className="h-7 w-7 sm:h-8 sm:w-8 group-hover:scale-110 transition-transform duration-300 mb-2" />
                    <div className="text-center">
                      <div className="text-xs text-gray-400 uppercase tracking-wider">
                        Instagram
                      </div>
                      <div className="text-sm font-medium whitespace-nowrap text-white">
                        digiente
                      </div>
                    </div>
                  </a>
                  {/* X (Twitter) - Light Blue/White #1DA1F2 */}
                  <a
                    href="https://x.com/digiente"
                    className="flex flex-col items-center text-[#1DA1F2] lg:text-white lg:hover:text-[#1DA1F2] transition-colors duration-300 group p-3 rounded-lg lg:hover:bg-gray-800 flex-shrink-0"
                    aria-label="Follow digiente on X"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Twitter className="h-7 w-7 sm:h-8 sm:w-8 group-hover:scale-110 transition-transform duration-300 mb-2" />
                    <div className="text-center">
                      <div className="text-xs text-gray-400 uppercase tracking-wider">
                        X
                      </div>
                      <div className="text-sm font-medium whitespace-nowrap text-white">
                        digiente
                      </div>
                    </div>
                  </a>

                

               
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section - Copyright and Links */}
          <div className="border-t border-gray-800 pt-[10px]">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
              {/* Copyright */}
              <div className="text-center lg:text-left">
                <span className="text-gray-400 text-sm">
                  ©{currentYear} Digiente Consultancy Services Limited
                </span>
              </div>

              {/* Policy Links */}
              {/* <div className="flex flex-wrap items-center justify-center lg:justify-end gap-4 lg:gap-6 text-sm">
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Term & Condition
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Accessibility Declaration
                </a>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
