import React from 'react';
import { motion } from 'framer-motion';
const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 1 }}
      className="relative min-h-screen"
      transition={{ 
        duration: 0.2,
        ease: [0.22, 1, 0.36, 1],
        delay: 0
      }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
