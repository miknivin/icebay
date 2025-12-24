'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

const stats = [
  { label: 'Franchises', value: 118, suffix: '+' },
  { label: 'Flavors', value: 100, suffix: '+' },
  { label: 'States', value: 11, suffix: '+' },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const duration = 2000;
    const startValue = 0;
    const endValue = value;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(startValue + (endValue - startValue) * easeOutQuart);

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-['Roboto',sans-serif] font-extrabold text-[#4C3026] text-[36px] md:text-[48px] lg:text-[56px]">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative py-16 md:py-20 bg-gradient-to-b from-[#FEE5B4] via-[#FEE5B4] to-white"
      style={{ marginTop: '-15px' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Horizontal row on all screens, with responsive spacing and text size */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="text-center flex-1 min-w-[200px]"
            >
              <motion.div
                whileHover={{ scale: 1.1, y: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="inline-block"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </motion.div>

              <p className="font-['Roboto',sans-serif] font-medium text-[#585858] text-[18px] md:text-[20px] mt-3 capitalize">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}