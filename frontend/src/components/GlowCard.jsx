import React from 'react';
import { motion } from 'framer-motion';

const GlowCard = ({ children, className = '', glowColor = 'from-purple-500/20 to-blue-500/20', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
      whileHover={{ y: -4, scale: 1.01 }}
      className={`relative group rounded-2xl border border-white/10 bg-[#12121a]/60 backdrop-blur-xl p-6 transition-all duration-300 hover:border-purple-500/30 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] ${className}`}
    >
      {/* Background glow layer */}
      <div className={`absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r ${glowColor} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100`} />
      
      {/* Inner card content */}
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );
};

export default GlowCard;
