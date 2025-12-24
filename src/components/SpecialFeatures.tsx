'use client';

import { motion } from 'motion/react';
import img24 from "figma:asset/0d18466a4e4a1c4b2afa5e8bfc6fb457ef722520.png";

const features = [
  {
    title: 'Made with Real Milk',
    description: 'We use fresh milk and real butterfat — no vegetable oils.',
    color: '#F8B04C',
  },
  {
    title: 'Rich & Creamy Taste',
    description: 'Every scoop feels smooth, thick, and naturally delicious.',
    color: '#F5688D',
  },
  {
    title: 'Pure & Clean Ingredients',
    description: 'Only honest ingredients you can trust — nothing unnecessary added.',
    color: '#6B4939',
  },
  {
    title: 'Hygienically Prepared',
    description: 'Crafted in a clean, safe, and modern production setup.',
    color: '#A0B267',
  },
  {
    title: 'Wide Variety of Flavours',
    description: "From classics to unique favourites, there's something for everyone.",
    color: '#504D95',
  },
  {
    title: 'Made with Love',
    description: 'Born from passion and nostalgia, every flavour carries genuine care.',
    color: '#75BB49',
  },
];

export function SpecialFeatures() {
  return (
    <section className="relative bg-white py-12 md:py-24">
      {/* Background blur effects - hidden on mobile */}
      <div className="absolute left-[-365px] top-[200px] w-[850px] h-[850px] pointer-events-none opacity-30 hidden lg:block">
        <div className="relative w-[633px] h-[633px] rotate-[243.251deg]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 783 783">
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="783" id="filter0_f_special1" width="783" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur" stdDeviation="37.5" />
              </filter>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_special1" x1="391.5" x2="554.5" y1="75" y2="471">
                <stop offset="0.158159" stopColor="#00DDFF" />
                <stop offset="1" stopColor="#F7A203" />
              </linearGradient>
            </defs>
            <g filter="url(#filter0_f_special1)" opacity="0.3">
              <circle cx="391.5" cy="391.5" fill="url(#paint0_linear_special1)" fillOpacity="0.4" r="316.5" />
            </g>
          </svg>
        </div>
      </div>

      <div className="absolute right-[-300px] top-[400px] w-[850px] h-[850px] pointer-events-none opacity-30 hidden lg:block">
        <div className="relative w-[633px] h-[633px] rotate-[133.793deg]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 783 783">
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="783" id="filter0_f_special2" width="783" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur" stdDeviation="37.5" />
              </filter>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_special2" x1="391.5" x2="554.5" y1="75" y2="471">
                <stop offset="0.158159" stopColor="#00DDFF" />
                <stop offset="1" stopColor="#F7A203" />
              </linearGradient>
            </defs>
            <g filter="url(#filter0_f_special2)" opacity="0.5">
              <circle cx="391.5" cy="391.5" fill="url(#paint0_linear_special2)" fillOpacity="0.4" r="316.5" />
            </g>
          </svg>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-5 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="font-['Roboto',sans-serif] font-bold text-[#4C3026] text-[32px] md:text-[48px] lg:text-[64px] text-center mb-8 md:mb-16"
          style={{ transform: 'rotate(-0.41deg)' }}
        >
          What Make Us Special
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="rounded-[25px] shadow-lg overflow-hidden h-[226px] md:h-[300px] lg:h-[360px] group cursor-pointer"
              style={{ backgroundColor: feature.color }}
            >
              <div className="p-4 md:p-6 lg:p-8 h-[134px] md:h-[170px] lg:h-[202px] flex flex-col justify-between">
                <div>
                  <motion.h3
                    className="font-['Roboto',sans-serif] font-semibold text-white text-[16px] md:text-[20px] lg:text-[24px] capitalize mb-2 md:mb-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
                  >
                    {feature.title}
                  </motion.h3>
                  <motion.p
                    className="font-['Roboto',sans-serif] font-normal text-[rgba(255,255,255,0.75)] text-[12px] md:text-[16px] lg:text-[20px] capitalize leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.4 }}
                  >
                    {feature.description}
                  </motion.p>
                </div>
              </div>

              {/* Decorative bottom image */}
              <motion.div
                className="relative h-[92px] md:h-[130px] lg:h-[158px] rounded-bl-[25px] rounded-br-[25px] overflow-hidden"
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="absolute inset-0 overflow-hidden rounded-bl-[25px] rounded-br-[25px]">
                  <img
                    src={img24}
                    alt=""
                    className="absolute h-[213.46%] left-[-0.03%] top-[-113.46%] w-[100.06%] max-w-none object-cover"
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}