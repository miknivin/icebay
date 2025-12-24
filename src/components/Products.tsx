'use client';

import { motion } from 'motion/react';
import imgFruitIceCream from "figma:asset/eed98c2fa834afa660cc930e3eb15323d1725ae2.png";
import imgIceCreamSticks from "figma:asset/dee1f18c258b7724425decff884e1f3407f24226.png";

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

export function Products() {
  return (
    <section className="relative bg-white py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="font-['Roboto',sans-serif] font-bold text-[#4C3026] text-[32px] md:text-[48px] lg:text-[64px] text-center mb-8 md:mb-16"
          style={{ transform: 'rotate(-0.41deg)' }}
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
  );
}