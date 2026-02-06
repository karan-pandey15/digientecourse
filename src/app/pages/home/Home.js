"use client";
import React from "react";
import { ArrowRight, Download, Play, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

// Define the component as a functional component explicitly
const Home = () => {
  

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
    },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut", delay: 0.4 },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const staggerChild = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const cryptoData = [
    {
      name: "Tether",
      symbol: "USDT",
      icon: "₮",
      color: "bg-green-500",
      status: "green",
    },
    {
      name: "Solana",
      symbol: "SOL",
      icon: "S",
      color: "bg-purple-600",
      status: "red",
    },
    {
      name: "Ethereum",
      symbol: "ETH",
      icon: "Ξ",
      color: "bg-blue-500",
      status: "green",
    },
    {
      name: "Tron",
      symbol: "TRX",
      icon: "T",
      color: "bg-red-600",
      status: "green",
    },
    {
      name: "THORChain",
      symbol: "RUNE",
      icon: "⚡",
      color: "bg-gray-600",
      status: "green",
    },
  ];

  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{ backgroundColor: "#2F5C9A" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="text-white space-y-6 sm:space-y-8 text-center lg:text-left"
            initial="hidden"
            animate="visible"
            variants={fadeInLeft}
          >
            <div className="space-y-4 sm:space-y-6">
              <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
             
              >
                Secure &<br />
                Easy-to-Use
                <br />
                Crypto Wallet
              </motion.h1>

              <motion.p
                className="text-lg sm:text-xl text-gray-200 max-w-md mx-auto lg:mx-0"
          
              >
                Store, Send & Receive
                <br />
                Cryptocurrencies with Confidence
              </motion.p>
            </div>

            <motion.button
              className="bg-lime-400 text-black px-6 sm:px-8 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-lime-300 transition-colors mx-auto lg:mx-0 transform hover:scale-105 duration-200"
       
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
              <ArrowRight size={20} />
            </motion.button>

            <motion.div
              className="flex items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-4 sm:pt-8"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div
                className="flex items-center gap-3"
                variants={staggerChild}
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-8 sm:w-10 h-8 sm:h-10 bg-black rounded-full flex items-center justify-center">
                  <Download size={16} className="text-white sm:w-5 sm:h-5" />
                </div>
                <span className="text-xs sm:text-[14px]">App Store</span>
              </motion.div>

              <motion.div
                className="flex items-center gap-3"
                variants={staggerChild}
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-8 sm:w-10 h-8 sm:h-10 bg-black rounded-full flex items-center justify-center">
                  <Play size={14} className="text-white ml-1 sm:w-4 sm:h-4" />
                </div>
                <span className="text-xs sm:text-[14px]">Google Play</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Phone Mockup */}
          <motion.div
            className="relative flex justify-center mt-8 lg:mt-0"
            initial="hidden"
            animate="visible"
            variants={fadeInRight}
          >
            {/* Green Background Card */}
            <motion.div
              className="relative bg-lime-400 rounded-2xl sm:rounded-3xl p-4 sm:p-6 w-full max-w-sm sm:max-w-md lg:w-80 h-80 sm:h-96 z-10"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="text-black text-xs sm:text-[14px] font-[500]">
                  My portfolio
                </div>
                <div className="space-y-1">
                  <div className="text-black text-xl sm:text-2xl font-bold">
                    7,565.08 XLM
                  </div>
                  <div className="text-black text-xs sm:text-[14px]">
                    $2,005.98 + $5,810.57
                  </div>
                </div>
              </div>

              {/* Phone mockup positioned over the green card */}
              <motion.div
                className="absolute top-12 sm:top-20 left-4 sm:left-8 w-56 sm:w-64 h-80 sm:h-96 bg-black rounded-2xl sm:rounded-3xl p-1 shadow-2xl"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <div className="bg-gray-900 rounded-2xl sm:rounded-3xl h-full p-3 sm:p-4 relative overflow-hidden">
                  {/* Status bar */}
                  <div className="flex justify-between items-center text-white text-xs mb-4 sm:mb-6">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-3 sm:w-4 h-1.5 sm:h-2 border border-white rounded-sm">
                        <div className="w-2 sm:w-3 h-0.5 sm:h-1 bg-white rounded-sm"></div>
                      </div>
                    </div>
                  </div>

                  {/* Current Balance */}
                  <motion.div
                    className="text-center mb-6 sm:mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1 }}
                  >
                    <div className="text-gray-400 text-xs sm:text-[14px] mb-1">
                      Current balance
                    </div>
                    <div className="text-white text-2xl sm:text-3xl font-bold">
                      38,867.45 USD
                    </div>
                  </motion.div>

                  {/* Crypto List */}
                  <motion.div
                    className="space-y-3 sm:space-y-4"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                  >
                    {cryptoData.map((crypto) => (
                      <motion.div
                        key={crypto.name}
                        className="flex items-center justify-between"
                        variants={staggerChild}
                        whileHover={{ scale: 1.02, x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div
                            className={`w-6 sm:w-8 h-6 sm:h-8 ${crypto.color} rounded-full flex items-center justify-center`}
                          >
                            <span className="text-white text-xs font-bold">
                              {crypto.icon}
                            </span>
                          </div>
                          <div>
                            <div className="text-white text-xs sm:text-[14px] font-[500]">
                              {crypto.name}
                            </div>
                            {crypto.symbol !== "USDT" &&
                              crypto.symbol !== "RUNE" && (
                                <div className="text-gray-400 text-xs">
                                  {crypto.symbol}
                                </div>
                              )}
                          </div>
                        </div>
                        <div
                          className={`w-1.5 sm:w-2 h-1.5 sm:h-2 ${
                            crypto.status === "green"
                              ? "bg-green-500"
                              : "bg-red-500"
                          } rounded-full`}
                        ></div>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Create Wallet Button */}
                  <motion.div
                    className="absolute bottom-4 sm:bottom-6 right-3 sm:right-4"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 1.4 }}
                  >
                    <motion.button
                      className="bg-lime-400 text-black px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold leading-tight hover:bg-lime-300 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      CREATE YOUR WALLET
                      <br />
                      WITH EASE
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Circular Element */}
            <motion.div
              className="absolute bottom-8 sm:bottom-16 left-8 sm:left-16 w-24 sm:w-32 h-24 sm:h-32 border-2 border-white rounded-full flex items-center justify-center z-20"
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                duration: 1,
                delay: 1.2,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <div className="flex flex-col items-center text-white text-xs">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowDown size={14} className="mb-1 sm:w-4 sm:h-4" />
                </motion.div>
                <span className="text-center leading-tight text-xs">
                  Learn more
                  <br />
                  about our
                  <br />
                  features
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;
