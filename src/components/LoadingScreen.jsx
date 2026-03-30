import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center"
      >
        <div className="relative mb-6">
          <Camera className="w-16 h-16 text-accent animate-pulse" />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
            className="absolute -bottom-2 left-0 h-1 bg-accent"
          ></motion.div>
        </div>
        <h2 className="text-2xl font-serif text-white tracking-[0.3em] uppercase">SSV</h2>
        <p className="text-[10px] text-accent tracking-[0.5em] uppercase mt-2">Capturing Moments</p>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
