import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroRippleProps {
  onDone: () => void;
}

const NAME = 'SWARAJ PATIL'.split('');

/**
 * 2-second skippable intro with animated gradient ripples & letter-by-letter reveal.
 */
export const IntroRipple: React.FC<IntroRippleProps> = ({ onDone }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 350);
    }, reduced ? 400 : 1900);
    return () => window.clearTimeout(t);
  }, [onDone]);

  const skip = () => {
    setVisible(false);
    setTimeout(onDone, 200);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-[#1a0818] text-white"
        >
          {/* Animated gradient ripples */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.25, opacity: 0.65 }}
              animate={{ scale: 3.2, opacity: 0 }}
              transition={{ duration: 1.8, delay: i * 0.28, ease: 'easeOut', repeat: Infinity }}
              className="pointer-events-none absolute w-72 h-72 rounded-full border-2"
              style={{
                borderColor: i % 2 === 0 ? '#ea580c' : '#2dd4bf',
                boxShadow: `0 0 60px ${i % 2 === 0 ? 'rgba(234,88,12,0.35)' : 'rgba(45,212,191,0.3)'}`,
              }}
            />
          ))}

          {/* Letter-by-letter wordmark */}
          <div className="relative z-10 flex flex-wrap justify-center font-head font-extrabold text-4xl sm:text-6xl tracking-[0.08em]">
            {NAME.map((ch, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.045, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className={ch === ' ' ? 'w-3 sm:w-5' : idx >= 7 ? 'text-[#fb923c]' : 'text-white'}
              >
                {ch}
              </motion.span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ delay: 0.55 }}
            className="relative z-10 mt-3 font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200"
          >
            Sahyadri Sessions · Nashik
          </motion.p>

          <button
            onClick={skip}
            className="absolute bottom-8 z-20 px-4 py-1.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 font-mono text-[11px] uppercase tracking-wider text-white/90 transition-colors"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
