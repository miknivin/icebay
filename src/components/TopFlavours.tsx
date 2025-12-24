'use client';

import { motion } from 'motion/react';
import imgAllInOne from "figma:asset/5733fb3b483dcf47c644d07cd8fce35989ec1726.png";
import imgIceBayMockup from "figma:asset/47d600f1107ce1996e18d8ceaca84632d29e2eb3.png";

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

export function TopFlavours() {
  return (
    <section className="relative bg-[#FEE5B4] py-16 md:py-24"
    >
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
  );
}
