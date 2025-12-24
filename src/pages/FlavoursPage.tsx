'use client';

import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ChocolateDripBackground } from '../components/ChocolateDripBackground';
import imgFruitIceCream from "figma:asset/eed98c2fa834afa660cc930e3eb15323d1725ae2.png";
import imgIceCreamSticks from "figma:asset/dee1f18c258b7724425decff884e1f3407f24226.png";
import imgAllInOne from "figma:asset/5733fb3b483dcf47c644d07cd8fce35989ec1726.png";
import imgIceBayMockup from "figma:asset/47d600f1107ce1996e18d8ceaca84632d29e2eb3.png";

const products = [
  {
    title: 'Water-Based',
    description: 'Refreshing frozen treats bursting with real fruit essence',
    bgColor: '#F0BFC7',
    image: imgFruitIceCream,
    imagePosition: 'right',
  },
  {
    title: 'Milk-Based',
    description: 'Creamy, authentic ice cream made with pure fresh milk.Classic',
    bgColor: '#DFAFCD',
    image: imgIceCreamSticks,
    imagePosition: 'right',
  },
  {
    title: 'Milk-Based Premium',
    description: 'Rich textures filled with exotic nuts and fruits. Indulge in Nature\'s Finest Crunch',
    bgColor: '#ECE4E3',
    image: imgFruitIceCream,
    imagePosition: 'right',
    textColor: '#4C3026',
  },
  {
    title: 'Milk-Based Premium Gold',
    description: 'Luxurious scoops crafted with decadent chocolates and toppings. The Gold Standard of Sweetness.',
    bgColor: '#D6BADA',
    image: imgIceCreamSticks,
    imagePosition: 'right',
  },
];
const flavours = [
  {
    name: 'Watermelon',
    description: 'A refreshing burst of cool, hydrating sweetness.',
    image: imgAllInOne,
    imageStyle: { h: '122.91%', left: '-389.87%', top: '-10.08%', w: '503.16%' },
  },
  {
    name: 'Tender Coconut',
    description: 'Creamy, natural coconut delight in every bite.',
    image: imgIceBayMockup,
    imageStyle: { h: '121.24%', left: '-90.38%', top: '-12.37%', w: '367.66%' },
  },
  {
    name: 'Fig & Honey',
    description: 'Rich honey sweetness blended with chewy figs',
    image: imgAllInOne,
    imageStyle: { h: '126.74%', left: '-191.52%', top: '-12.38%', w: '481.82%' },
  },
  {
    name: 'Salt & Caramel',
    description: 'A luxurious mix of savory salt and sweet caramel.',
    image: imgAllInOne,
    imageStyle: { h: '121.9%', left: '-109.27%', top: '-12.45%', w: '526.49%' },
  },
  {
    name: 'Mango',
    description: 'The pure, tropical taste of sun-ripened mangoes.',
    image: imgAllInOne,
    imageStyle: { h: '130.43%', left: '0', top: '-15.36%', w: '462.21%' },
  },
  {
    name: 'Mango',
    description: 'The pure, tropical taste of sun-ripened mangoes.',
    image: imgAllInOne,
    imageStyle: { h: '130.43%', left: '0', top: '-15.36%', w: '462.21%' },
  },
];

export function FlavoursPage() {
  return (
    <div className="relative bg-white min-h-screen">
      <Header />

      {/* Background blur effects */}
      <div className="absolute left-[611px] top-[1031px] w-[633px] h-[633px] pointer-events-none">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 783 783">
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="783" id="filter0_f_flavour1" width="783" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur" stdDeviation="37.5" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_flavour1" x1="391.5" x2="554.5" y1="75" y2="471">
              <stop offset="0.158159" stopColor="#00DDFF" />
              <stop offset="1" stopColor="#F7A203" />
            </linearGradient>
          </defs>
          <g filter="url(#filter0_f_flavour1)" opacity="0.3">
            <circle cx="391.5" cy="391.5" fill="url(#paint0_linear_flavour1)" fillOpacity="0.4" r="316.5" />
          </g>
        </svg>
      </div>

      <div className="absolute left-[-365px] top-[1843px] w-[633px] h-[633px] pointer-events-none" style={{ transform: 'rotate(-116.75deg)' }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 783 783">
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="783" id="filter0_f_flavour2" width="783" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur" stdDeviation="37.5" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_flavour2" x1="391.5" x2="554.5" y1="75" y2="471">
              <stop offset="0.158159" stopColor="#00DDFF" />
              <stop offset="1" stopColor="#F7A203" />
            </linearGradient>
          </defs>
          <g filter="url(#filter0_f_flavour2)" opacity="0.3">
            <circle cx="391.5" cy="391.5" fill="url(#paint0_linear_flavour2)" fillOpacity="0.4" r="316.5" />
          </g>
        </svg>
      </div>

      <div className="absolute right-[-50px] top-[1781px] w-[633px] h-[633px] pointer-events-none opacity-50" style={{ transform: 'rotate(133.79deg)' }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 783 783">
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="783" id="filter0_f_flavour3" width="783" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur" stdDeviation="37.5" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_flavour3" x1="391.5" x2="554.5" y1="75" y2="471">
              <stop offset="0.158159" stopColor="#00DDFF" />
              <stop offset="1" stopColor="#F7A203" />
            </linearGradient>
          </defs>
          <g filter="url(#filter0_f_flavour3)" opacity="0.3">
            <circle cx="391.5" cy="391.5" fill="url(#paint0_linear_flavour3)" fillOpacity="0.4" r="316.5" />
          </g>
        </svg>
      </div>

      <div className="absolute right-[-100px] top-[2085px] w-[633px] h-[633px] pointer-events-none opacity-25">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 783 783">
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="783" id="filter0_f_flavour4" width="783" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur" stdDeviation="37.5" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_flavour4" x1="391.5" x2="554.5" y1="75" y2="471">
              <stop offset="0.158159" stopColor="#00DDFF" />
              <stop offset="1" stopColor="#F7A203" />
            </linearGradient>
          </defs>
          <g filter="url(#filter0_f_flavour4)" opacity="0.3">
            <circle cx="391.5" cy="391.5" fill="url(#paint0_linear_flavour4)" fillOpacity="0.4" r="316.5" />
          </g>
        </svg>
      </div>

      {/* Hero Section with Animated Chocolate Drip Background */}
      <ChocolateDripBackground />

      {/* Milk background gradient section */}
      <section className="relative z-10" style={{
        marginTop: '-15px'
      }}>
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: 'linear-gradient(183.57deg, #FEE5B4 37.22%, #FFFFFF 97.34%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12 pt-32 md:pt-40 lg:pt-48 pb-12 md:pb-24">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="font-['Roboto',sans-serif] font-bold text-[#4C3026] text-[48px] md:text-[56px] lg:text-[64px] text-center mb-8 md:mb-16"
            style={{ transform: 'rotate(-0.41deg)', marginTop: '-110px' }}
          >
            Our Products
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative rounded-[5px] overflow-hidden h-[100px] md:h-[200px] lg:h-[280px] shadow-lg group cursor-pointer"
                style={{ backgroundColor: product.bgColor }}
              >
                {/* Product Image */}
                <motion.div
                  className="absolute right-0 top-0 w-[100px] h-[80px] md:w-[250px] md:h-[200px] lg:w-[352px] lg:h-[281px] overflow-hidden"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <img
                    src={product.image}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </motion.div>

                {/* Content */}
                <div className="relative z-10 p-4 md:p-6 lg:p-8 h-full flex flex-col justify-between">
                  <div>
                    <motion.h3
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
                      className="font-['Inter',sans-serif] font-bold text-[15px] md:text-[20px] lg:text-[28px] mb-1 md:mb-3"
                      style={{
                        letterSpacing: '-1.12px',
                        color: product.textColor || '#4C3026'
                      }}
                    >
                      {product.title}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.4 }}
                      className="font-['Inter',sans-serif] font-medium text-[9px] md:text-[11px] lg:text-[13px] leading-[1.5] max-w-[113px] md:max-w-[180px] lg:max-w-[280px]"
                      style={{
                        letterSpacing: '-0.32px',
                        color: product.textColor ? 'rgba(76, 48, 38, 0.75)' : 'rgba(255, 255, 255, 1)'
                      }}
                    >
                      {product.description}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Flavours Section */}
      <section className="relative bg-[#FEE5B4] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="font-['Roboto',sans-serif] font-bold text-[#4c3026] text-[40px] md:text-[64px] text-center mb-12 md:mb-16"
          >
            Top Flavours
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 max-w-5xl mx-auto">
            {flavours.map((flavour, index) => (
              <motion.div
                key={`${flavour.name}-${index}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="flex flex-col items-center"
              >
                {/* Ice Cream Image */}
                <motion.div
                  whileHover={{ y: -10, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="relative w-[158px] h-[364px] mb-4 overflow-hidden"
                >
                  <img
                    src={flavour.image}
                    alt={flavour.name}
                    className="absolute max-w-none"
                    style={{
                      height: flavour.imageStyle.h,
                      left: flavour.imageStyle.left,
                      top: flavour.imageStyle.top,
                      width: flavour.imageStyle.w,
                    }}
                  />
                </motion.div>

                {/* Flavour Info */}
                <div className="text-center mb-4">
                  <h3 className="font-['Roboto',sans-serif] font-bold text-[#4c3026] text-[20px] md:text-[24px] mb-2">
                    {flavour.name}
                  </h3>
                  <p className="font-['Roboto',sans-serif] text-[rgba(76,48,38,0.75)] text-[11px] capitalize leading-[15px] max-w-[141px] mx-auto">
                    {flavour.description}
                  </p>
                </div>

                {/* View Button */}
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 4px 12px rgba(76, 48, 38, 0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                  className="bg-[#4c3026] text-white font-['Roboto',sans-serif] font-bold text-[16px] px-6 py-1.5 rounded-[25px] shadow-md"
                >
                  View
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}