'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Rahul Sharma",
    rating: 5,
    text: "The best ice cream I've ever had! The chocolate dip is absolutely divine. You can really taste the purity in every scoop. My kids love it!"
  },
  {
    name: "Priya Varma",
    rating: 5,
    text: "Ice Bay has become our family's favorite dessert spot. The flavors are so unique and natural. Highly recommended for any ice cream lover!"
  },
  {
    name: "Anand Krishna",
    rating: 4,
    text: "Great quality and excellent service. The franchise model seems very strong. I love the variety of flavors they offer, especially the classic ones."
  },
  {
    name: "Sneha Reddy",
    rating: 5,
    text: "The pure quality and innovative flavors make Ice Bay stand out. It's truly India's most trusted brand when it comes to healthy and tasty treats."
  },
  {
    name: "Vikram Malhotra",
    rating: 5,
    text: "Wonderful experience! The packaging is great and the ice cream stays perfect until it reaches home. The chocolate coating is thick and crunchy."
  }
];

export function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play feature
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="min-h-[280px] md:min-h-[320px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center text-center"
            >
              {/* Stars */}
              <div className="flex items-center justify-center gap-1 md:gap-2 mb-4 md:mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className="md:w-[32px] md:h-[32px]"
                    fill={i < testimonials[currentIndex].rating ? "#F7A203" : "#D9D9D9"}
                    stroke={i < testimonials[currentIndex].rating ? "#F7A203" : "#D9D9D9"}
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="font-['Roboto',sans-serif] font-medium text-[rgba(76,48,38,0.85)] text-[16px] md:text-[22px] italic leading-relaxed mb-6 md:mb-8 max-w-2xl">
                "{testimonials[currentIndex].text}"
              </p>

              {/* Name */}
              <h3 className="font-['Roboto',sans-serif] font-bold text-[#4C3026] text-[20px] md:text-[24px]">
                {testimonials[currentIndex].name}
              </h3>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 md:gap-3 mt-8 md:mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`transition-all duration-300 rounded-full ${index === currentIndex
                  ? 'w-8 h-2 md:w-10 md:h-2.5 bg-[#4C3026]'
                  : 'w-2 h-2 md:w-2.5 md:h-2.5 bg-[#D9D9D9] hover:bg-[#4C3026]/30'
                }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}