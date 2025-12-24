'use client';

import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ChocolateDripBackground } from '../components/ChocolateDripBackground';
import imgVector2 from "figma:asset/36b9e6c28110a6518879d7ffabdd359749973a32.png";

export function AboutUsPage() {
  return (
    <div className="relative bg-white min-h-screen">
      <Header />

      {/* Hero Section with Animated Chocolate Drip Background */}
      <ChocolateDripBackground
        desktopHeight="1140px"
        tabletHeight="1140px"
        mobileHeight="1450px"
      >
        <div className="flex flex-col items-center justify-start h-full px-6 md:px-12 text-center pt-32 md:pt-40 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-[1157px]"
          >
            <p
              className="font-['Roboto',sans-serif] font-medium text-[16px] md:text-[18px] leading-[30px] md:leading-[35px] text-justify capitalize text-white"
              style={{ textShadow: '0px 2px 4px rgba(0,0,0,0.6)' }}
            >
              Welcome to a world where every scoop tells a story of sweetness and joy. At ICE BAY, we believe in the pure delight of real ice cream, crafted from nature's finest ingredients. We blend fresh fruits, rich milk, and pure butter to create flavours that aren't just a treat but a nostalgic experience. Forget the ordinary; discover the extraordinary taste of genuine ice cream made with passion, served with love.
              <br /><br />
              <span className="block text-center font-bold text-white text-[32px] md:text-[40px] my-6">About Us</span>

              From a passionate idea to a beloved brand, ICE BAY's journey has been one of rapid growth and unwavering commitment to quality. In just 2.5 years, we have grown to over 154 franchises, with 90 in Kerala and more than 60 across Tamil Nadu, Pondicherry, and Karnataka. Our flavour family has also expanded, starting with 18 and now offering over 60 unique creations within our first year. We are excited to announce that we are soon bringing the pure taste of ICE BAY to Hyderabad.
              <br /><br />
              At ICE BAY, we stand for purity. In a market where 90% of products are frozen desserts made with vegetable fat, we are proud to be in the 10% that serves pure ice cream. Our promise is simple: no vegetable fat, no frozen dessert mixes; just the wholesome goodness of fresh fruits, milk, and butter in every scoop. This commitment to quality is what makes us a leading ice cream franchise in India.
            </p>
          </motion.div>
        </div>
      </ChocolateDripBackground>

      {/* Overlapping Content Section */}
      <section
        className="relative z-10"
        style={{
          marginTop: '-150px'
        }}
      >
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: 'linear-gradient(183.57deg, #FEE5B4 37.22%, #FFFFFF 97.34%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-16"
          style={{
            marginTop: '89px'
          }}>
          {/* Mission & Vision Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-['Roboto',sans-serif] font-bold text-[#4C3026] text-[32px] md:text-[48px] lg:text-[64px] text-center mb-8 md:mb-16"
              style={{ transform: 'rotate(-0.41deg)' }}
            >
              Our Mission & Vision
            </h2>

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
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
