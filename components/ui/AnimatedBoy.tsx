'use client';
import { motion } from 'framer-motion';

export default function AnimatedBoy() {
  return (
    <div className="relative w-full h-full flex items-end justify-center overflow-hidden rounded-full bg-surface border border-gold">
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-[85%] h-[85%] origin-bottom"
      >
        {/* Shoulders / Body */}
        <path 
          d="M20 100 C 20 70, 80 70, 80 100" 
          fill="#12203A" 
          stroke="#C9A84C" 
          strokeWidth="2"
        />
        {/* Shirt Collar */}
        <path d="M40 75 L50 85 L60 75" fill="#F0EDE6" />
        {/* Tie */}
        <path d="M48 85 L52 85 L50 95 Z" fill="#C9A84C" />

        {/* Head */}
        <circle cx="50" cy="50" r="22" fill="#FFD2B1" />
        
        {/* Hair */}
        <path d="M28 50 C 28 20, 72 20, 72 50 C 72 35, 28 35, 28 50 Z" fill="#2D1A11" />
        <path d="M35 30 C 40 25, 60 25, 65 30 C 50 35, 40 30, 35 30 Z" fill="#2D1A11" />

        {/* Glasses */}
        <rect x="35" y="45" width="12" height="8" rx="2" fill="none" stroke="#0A1628" strokeWidth="1.5" />
        <rect x="53" y="45" width="12" height="8" rx="2" fill="none" stroke="#0A1628" strokeWidth="1.5" />
        <path d="M47 49 L53 49" stroke="#0A1628" strokeWidth="1.5" />

        {/* Eyes */}
        <circle cx="41" cy="49" r="1.5" fill="#0A1628" />
        <circle cx="59" cy="49" r="1.5" fill="#0A1628" />

        {/* Smile */}
        <path d="M45 58 Q 50 62 55 58" stroke="#D97A7A" strokeWidth="1.5" strokeLinecap="round" fill="none" />

        {/* Waving Hand Group */}
        <motion.g
          originX="0.8"
          originY="0.9"
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, -20, 20, -20, 20, 0] }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
          style={{ transformOrigin: '75px 85px' }}
        >
          {/* Arm */}
          <path d="M75 85 C 85 75, 85 65, 80 60" fill="none" stroke="#12203A" strokeWidth="6" strokeLinecap="round" />
          {/* Hand */}
          <circle cx="80" cy="58" r="6" fill="#FFD2B1" />
          {/* Fingers */}
          <path d="M78 54 L76 48 M80 52 L79 46 M82 53 L82 47" stroke="#FFD2B1" strokeWidth="2" strokeLinecap="round" />
        </motion.g>
      </svg>
    </div>
  );
}
