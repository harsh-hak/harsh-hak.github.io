import React from 'react';
import { motion } from 'framer-motion';

const FadeInSection = ({ children, delay = '0ms' }) => {
  const delaySec = parseFloat(delay) / 1000 || 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: delaySec }}
    >
      {children}
    </motion.div>
  );
};

export default FadeInSection;
