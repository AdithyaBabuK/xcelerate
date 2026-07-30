import React from 'react';
import { motion } from 'motion/react';

/**
 * StarSparkle Component
 * Renders a custom 4-pointed sparkle SVG matching the Xcelerate design theme.
 * Includes gentle floating, rotating, and scaling keyframe animations using Motion.
 */
export const StarSparkle = ({
  className = '',
  size = 36,
  color = 'currentColor',
  animate = true
}) => {
  const content = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M50 0 C50 35 35 50 0 50 C35 50 50 65 50 100 C50 65 65 50 100 50 C65 50 50 35 50 0 Z"
        fill={color}
      />
      <path
        d="M50 20 L58 42 L80 50 L58 58 L50 80 L42 58 L20 50 L42 42 Z"
        fill="none"
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="2"
      />
    </svg>
  );

  if (!animate) return content;

  return (
    <motion.div
      animate={{
        y: [0, -8, 0],
        rotate: [0, 5, -5, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="inline-block drop-shadow-[0_0_12px_rgba(139,92,246,0.6)]"
    >
      {content}
    </motion.div>
  );
};

/**
 * XcelerateLogoIcon Component
 * Renders the brand logo icon featuring crossed angled chevrons seen in header and footer.
 */
export const XcelerateLogoIcon = ({ size = 28, className = '' }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 8 L20 20 L8 32 M14 8 L26 20 L14 32" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 8 L20 20 L32 32 M26 8 L14 20 L26 32" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      </svg>
    </div>
  );
};
