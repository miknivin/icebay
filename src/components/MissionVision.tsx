'use client';

import { motion } from 'motion/react';
import imgVector2 from "figma:asset/36b9e6c28110a6518879d7ffabdd359749973a32.png";

export function MissionVision() {
  return (
    <section className="relative bg-white py-12 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="font-['Roboto',sans-serif] font-bold text-[#4C3026] text-[32px] md:text-[48px] lg:text-[64px] text-center mb-8 md:mb-16"
          style={{ transform: 'rotate(-0.41deg)' }}
        >
          Our Mission & Vision
        </motion.h2>

        {/* Same design for both mobile and desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
          className="relative max-w-6xl mx-auto"
        >
          {/* Background shape */}
          <div className="relative w-full">
            <img
              src={imgVector2}
              alt=""
              className="w-full h-auto"
            />

            {/* Content overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-3 sm:px-8 md:px-16 lg:px-32 py-4 md:py-12 lg:py-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-center mb-3 md:mb-10 w-full"
              >
                <h3 className="font-['Roboto',sans-serif] font-semibold text-white text-[14px] sm:text-[20px] md:text-[32px] lg:text-[40px] capitalize mb-1.5 md:mb-5">
                  Mission
                </h3>
                <p className="font-['Roboto',sans-serif] font-normal text-[rgba(255,255,255,0.85)] text-[8px] sm:text-[12px] md:text-[18px] lg:text-[19px] leading-tight md:leading-relaxed max-w-4xl mx-auto px-1">
                  To craft the purest and most delightful ice cream using only fresh, natural ingredients, bringing moments of authentic joy and nostalgic happiness to every customer we serve
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-center w-full"
              >
                <h3 className="font-['Roboto',sans-serif] font-semibold text-white text-[14px] sm:text-[20px] md:text-[32px] lg:text-[40px] capitalize mb-1.5 md:mb-5">
                  Vision
                </h3>
                <p className="font-['Roboto',sans-serif] font-normal text-[rgba(255,255,255,0.85)] text-[8px] sm:text-[12px] md:text-[18px] lg:text-[19px] leading-tight md:leading-relaxed max-w-4xl mx-auto px-1">
                  To become India's most trusted and beloved ice cream brand, celebrated for our unwavering commitment to quality, purity, and flavour innovation, while expanding our family of franchises to share our passion across the nation.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}