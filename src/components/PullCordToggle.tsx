import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface PullCordToggleProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

/** Hanging wooden pull-cord light switch inspired by therishithakor.com */
export const PullCordToggle: React.FC<PullCordToggleProps> = ({ theme, onToggle }) => {
  const [pulling, setPulling] = useState(false);

  const handlePull = () => {
    setPulling(true);
    onToggle();
    window.setTimeout(() => setPulling(false), 420);
  };

  return (
    <motion.button
      type="button"
      onClick={handlePull}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Pull cord to switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      initial={false}
      animate={{ y: pulling ? 22 : 0 }}
      whileHover={{ y: 8 }}
      whileTap={{ y: 26 }}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className="fixed top-0 right-14 sm:right-24 z-[45] flex flex-col items-center cursor-pointer group focus:outline-none hidden md:flex"
    >
      {/* Braided cord */}
      <div
        className="w-[3px] h-28 sm:h-36 transition-colors duration-300"
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'repeating-linear-gradient(45deg, #d6ccb8 0px, #d6ccb8 2px, #a89f8d 2px, #a89f8d 4px)'
              : 'repeating-linear-gradient(45deg, #e7dfd1 0px, #e7dfd1 2px, #b8ad99 2px, #b8ad99 4px)',
          boxShadow: '2px 0 8px rgba(0,0,0,0.28)',
        }}
      />
      {/* Brass collar */}
      <div
        className="w-2.5 h-1.5 rounded-sm"
        style={{ background: 'linear-gradient(90deg, #b88b3f, #f5e2a4, #8c6626)' }}
      />
      {/* Wooden teardrop finial */}
      <div
        className="w-4 h-7 rounded-t-[45%] rounded-b-[65%] -mt-0.5 shadow-xl transition-transform group-hover:scale-105"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, #c8874b 0%, #8a4f21 55%, #46230c 100%)',
          boxShadow: '0 10px 20px rgba(0,0,0,0.45)',
        }}
      />
    </motion.button>
  );
};

export default PullCordToggle;
