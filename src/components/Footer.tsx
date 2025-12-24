'use client';

import { motion } from 'motion/react';
import { Facebook, Instagram } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const socialLinks = [
  {
    icon: Facebook,
    label: 'Facebook',
    color: '#1877F2',
    url: 'https://www.facebook.com/people/ICE-BAY/61550551637983/?mibextid=ZbWKwL'
  },
  {
    icon: Instagram,
    label: 'Instagram',
    color: '#E4405F',
    url: 'https://www.instagram.com/icebaypops/?igsh=MWl5Yzk0enJudnFyOA%3D%3D#'
  },
];

export function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="relative bg-[#585858] text-white py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-6 md:mb-8">
          {/* Logo & Address */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-1"
          >
            <div className="w-[37px] h-[71px] mb-4 md:mb-6 relative">
              <img
                src="/images/logo.png"
                alt="Ice Bay Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="font-['Roboto',sans-serif] font-medium text-[15px] text-[rgba(255,255,255,0.75)] leading-relaxed mb-2" style={{ transform: 'rotate(-0.41deg)' }}>
              Mecoca Group, Cheriyavelinalloor PO,
              <br />
              Roadvila, Kollam 691516 , Kerala
            </p>
            <p className="font-['Roboto',sans-serif] font-medium text-[15px] text-[rgba(255,255,255,0.75)] leading-relaxed">
              Toll Free customer care no : <span className="font-bold">1800 889 2080</span>
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="md:col-span-2"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Office */}
              <div>
                <h3 className="font-['Roboto',sans-serif] font-bold text-white text-[16px] mb-2 md:mb-3">
                  Office:
                </h3>
                <div className="font-['Roboto',sans-serif] text-[rgba(255,255,255,0.75)] text-[16px] space-y-1" style={{ transform: 'rotate(-0.41deg)' }}>
                  <p>Ph : +91- 9790525565 (Tamilnadu)</p>
                  <p>Mob :+91- 8282825230 (Kerala)</p>

                </div>
              </div>

              {/* Emails */}
              <div>
                <h3 className="font-['Roboto',sans-serif] font-medium text-white text-[16px] mb-2 md:mb-3">
                  Emails:
                </h3>
                <div className="font-['Roboto',sans-serif] text-[rgba(255,255,255,0.75)] text-[15px] md:text-[16px] space-y-1" style={{ transform: 'rotate(-0.41deg)' }}>
                  <p>mecocagroup@gmail.com</p>

                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="md:col-span-1"
          >
            <div className="space-y-2 md:space-y-3">
              <motion.button
                onClick={() => navigate('/about')}
                whileHover={{ x: 5, color: '#FEE5B4' }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="block font-['Roboto',sans-serif] font-medium text-[rgba(255,255,255,0.75)] text-[20px] hover:text-[#FEE5B4] transition-colors text-left"
                style={{ transform: 'rotate(-0.41deg)' }}
              >
                About us
              </motion.button>
              <motion.button
                onClick={() => navigate('/flavours')}
                whileHover={{ x: 5, color: '#FEE5B4' }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="block font-['Roboto',sans-serif] font-medium text-[rgba(255,255,255,0.75)] text-[20px] hover:text-[#FEE5B4] transition-colors text-left"
                style={{ transform: 'rotate(-0.41deg)' }}
              >
                Flavours
              </motion.button>
              <motion.button
                onClick={() => navigate('/franchise')}
                whileHover={{ x: 5, color: '#FEE5B4' }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="block font-['Roboto',sans-serif] font-medium text-[rgba(255,255,255,0.75)] text-[20px] hover:text-[#FEE5B4] transition-colors text-left"
                style={{ transform: 'rotate(-0.41deg)' }}
              >
                Franchise
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="border-t border-[rgba(255,255,255,0.2)] pt-6 md:pt-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
            <p className="font-['Inter',sans-serif] text-gray-50 text-[12px]" style={{ letterSpacing: '-0.32px' }}>
              Follow us on social media:
            </p>

            <div className="flex items-center gap-3 md:gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-white p-2.5 rounded-[6px] shadow-md hover:shadow-lg transition-shadow"
                  aria-label={social.label}
                >
                  <social.icon size={15} className="md:w-[16px] md:h-[16px]" style={{ color: social.color }} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}