"use client";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";

export default function Pricing() {
  const router = useRouter();

  const handleJoinNow = () => {
    router.push("/contactus");
  };

  const features = [
    "60+ Hours of Live Sessions",
    "15+ Real-World Projects",
    "Frontend + Backend + Mobile Apps",
    "AI Tools Training (Copilot, ChatGPT)",
    "DevOps & Cloud Deployment",
    "Job Referrals + Interview Prep",
    "Lifetime Course Access",
    "Resume & Portfolio Building",
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C252E] mb-4">
            Simple Pricing
          </h2>
          <p className="text-lg md:text-xl text-[#637381]">
            Affordable Investment
          </p>
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white border-2 border-[#0092B8] rounded-2xl shadow-xl overflow-hidden relative">
            {/* Best Value Badge */}
            <div className="absolute top-0 right-0 bg-[#0092B8] text-white px-6 py-2 rounded-bl-2xl font-semibold">
              Best Value
            </div>

            <div className="p-8 md:p-10">
              {/* Price Section */}
              <div className="text-center mb-8 pt-4">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <span className="text-2xl md:text-3xl text-[#919EAB] line-through font-semibold">
                    ₹80,000
                  </span>
                  <span className="bg-[#FFF3E0] text-[#FF9800] px-3 py-1 rounded-full text-sm font-semibold">
                    Bootcamp Price
                  </span>
                </div>

                <div className="flex items-end justify-center gap-2 mb-2">
                  <span className="text-5xl md:text-6xl font-bold text-[#0092B8]">
                    ₹1,499
                  </span>
                  <span className="text-2xl text-[#637381] mb-2">
                    /month
                  </span>
                </div>

                <p className="text-[#637381] font-medium">
                  for 3 months
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-[#E3F5FF] rounded-full flex items-center justify-center mt-0.5">
                      <Icon
                        icon="mdi:check-bold"
                        className="w-4 h-4 text-[#0092B8]"
                      />
                    </div>
                    <span className="text-[#1C252E] font-medium">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <motion.button
                onClick={handleJoinNow}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#0092B8] hover:bg-[#007A9A] text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                Join Now - Start Free Session
                <Icon icon="mdi:arrow-right" className="w-6 h-6" />
              </motion.button>

              {/* Trust Message */}
              <div className="mt-6 text-center space-y-2">
                <p className="text-[#637381] text-sm">
                  No hidden charges • Pay monthly • First session FREE
                </p>
                <div className="flex items-center justify-center gap-4 text-xs text-[#919EAB]">
                  <div className="flex items-center gap-1">
                    <Icon icon="mdi:shield-check" className="w-4 h-4 text-[#0092B8]" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon icon="mdi:credit-card-outline" className="w-4 h-4 text-[#0092B8]" />
                    <span>Easy Installments</span>
                  </div>
                 
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="bg-[#F4F6F8] border border-[#DFE3E8] rounded-xl p-6 max-w-2xl mx-auto">
            <div className="flex items-start gap-3">
              <Icon
                icon="mdi:information-outline"
                className="w-6 h-6 text-[#0092B8] flex-shrink-0 mt-0.5"
              />
              <div className="text-left">
                <p className="text-[#1C252E] font-semibold mb-2">
                  Complete Package for Just ₹4,497 (3 months)
                </p>
                <p className="text-[#637381] text-sm leading-relaxed">
                  Compare this to traditional bootcamps charging ₹50,000-₹80,000 for the same content. 
                  You get live sessions, real projects, AI tools training, and job placement support at 
                  a fraction of the cost.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}