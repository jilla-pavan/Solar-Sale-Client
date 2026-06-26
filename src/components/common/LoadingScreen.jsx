import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const duration = 1500; // 1.5s total load time
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 400); // Wait for exit animation
          }, 200);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-primary-dark text-white"
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center max-w-xs w-full px-6">
            {/* SVG Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-20 h-20 mb-6 flex items-center justify-center bg-[#FAFAF8] rounded-3xl p-4 shadow-xl"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="45" fill="#0B1F3A" />
                <path d="M 45 22 L 75 22 L 65 42 L 35 42 Z" fill="#F4B400" />
                <line x1="55" y1="22" x2="47" y2="42" stroke="#0B1F3A" stroke-width="2" />
                <line x1="65" y1="22" x2="56" y2="42" stroke="#0B1F3A" stroke-width="2" />
                <line x1="40" y1="32" x2="70" y2="32" stroke="#0B1F3A" stroke-width="1.5" />
                <path d="M 52 38 L 30 68 L 48 68 L 35 88 L 70 53 L 48 53 Z" fill="#2E7D32" stroke="#FAFAF8" stroke-width="2" stroke-linejoin="round" />
              </svg>
            </motion.div>

            {/* Brand Title */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="font-heading text-2xl font-bold tracking-wider text-center text-white mb-2"
            >
              SUNVOLT
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-[10px] uppercase font-semibold tracking-[0.2em] text-gray-300 text-center mb-8"
            >
              Energy Solutions
            </motion.p>

            {/* Progress Bar Container */}
            <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-secondary"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            
            {/* Loading text percentage */}
            <span className="text-[10px] font-mono text-gray-400 mt-2 font-medium tracking-widest">
              {Math.round(progress)}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
