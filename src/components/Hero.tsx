import { motion } from "framer-motion";
import { useState, useLayoutEffect } from "react";

export default function Hero() {
  const [isDesktop, setIsDesktop] = useState(false);

  useLayoutEffect(() => {
    const checkSize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  const desktopStyle = { marginTop: '-100px' };
  const mobileStyle = { marginTop: '50px' };

  return (
    <section
      className="relative w-full min-h-screen overflow-hidden flex items-center justify-center bg-[#4D3027]"
      style={{ backgroundColor: '#4D3027' }}
    >

      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.2) 0%, transparent 60%)'
        }}
      />

      <div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16 pb-32 md:pb-48"
        style={{ paddingTop: isDesktop ? '40px' : '130px' }}
      >

        {/* Left Content Side */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left order-1 md:order-1 md:translate-x-[-100px]">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white text-[40px] font-bold leading-tight mb-4 md:mb-6 font-['Roboto',sans-serif]"
            style={{
              fontSize: isDesktop ? '60px' : '30px',
              marginTop: isDesktop ? '0' : '-105px'
            }}
          >
            Share a Stick,<br />
            Spread Happiness.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-white text-[18px] md:text-[24px] font-medium mb-8 md:mb-10 font-['Roboto',sans-serif]"
            style={{ marginRight: isDesktop ? '50px' : '0px' }}
          >
            Taste the Purity. Every Scoop a Celebration
          </motion.p>

          {/* <div className="w-fit md:translate-x-[-50px]">
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white text-[#4D3027] px-8 py-3 md:px-10 md:py-4 rounded-full font-bold text-[18px] md:text-[22px] shadow-lg hover:shadow-xl transition-shadow"
              style={{ marginRight: isDesktop ? '200px' : '0px' }}
            >
              View now
            </motion.button>
          </div> */}
        </div>

        <div
          className="w-full md:w-1/2 flex justify-center items-center order-2 md:order-2"
          style={isDesktop ? desktopStyle : mobileStyle}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: isDesktop ? 20 : 0 }}
            animate={{ opacity: 1, scale: isDesktop ? 1 : 1.5, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full aspect-video"
            style={{ maxWidth: isDesktop ? '480px' : 'none' }}
          >
            {/* No box styling */}
            <div className="w-full h-full rounded-2xl overflow-hidden">
              <video
                src="/videos/ice-cream.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wavy/Drip Shape - z-20 to sit ON TOP of the video box */}
      <div className="absolute left-0 right-0 bottom-0 w-full h-[150px] sm:h-[200px] md:h-[230px] pointer-events-none z-20">
        <svg
          className="w-full h-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1281 336"
        >
          <path
            d="M0 62.2067V335.207H1281V62.2067C1281 23.3451 1192.5 -45.2932 1168.5 43.2067C1144.25 132.638 1180.01 199.884 1066.5 236.207C991.5 260.207 948.5 62.2067 876 62.2067C807.672 62.2067 934.427 230.767 712.5 129.207C653.5 102.207 688.5 271.207 653.5 271.207C578.555 271.207 492.133 66.9473 426 102.207C366.416 133.974 404.757 233.077 340 252.207C264.267 274.578 184 98.7068 145.5 165.707C89.4056 263.326 -2.68214e-05 -12.6164 0 62.2067Z"
            fill="#FEE5B4"
          />
        </svg>
      </div>

    </section>
  );
}