import React from 'react';
import { motion as Motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-center">
      <Motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center"
      >
        <div className="relative mb-6 flex justify-center">
          <img
            src="/ssv-photography-logo-cropped.png"
            alt="SSV Photography Videography and Films"
            className="h-24 w-auto max-w-[260px] object-contain animate-pulse"
          />
          <Motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
            className="absolute -bottom-4 left-0 h-1 bg-accent"
          ></Motion.div>
        </div>
      </Motion.div>
    </div>
  );
};

export default LoadingScreen;
