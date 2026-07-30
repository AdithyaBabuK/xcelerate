import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';

/**
 * Tilt3DCard Component
 * Wraps children with interactive 3D mouse tilt, depth translation, and dynamic specular gloss shine.
 */
export const Tilt3DCard = ({
  children,
  className = '',
  maxTilt = 8, // Refined rotation degrees for smooth feel
  scaleOnHover = 1.01,
  perspective = 1000,
  showGlare = false, // Disabled glare overlay by default to avoid square light box artifacts on rounded cards
  disabled = false,
  onClick
}) => {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    if (!width || !height) return;

    // Relative cursor position (-0.5 to 0.5)
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    // Smooth tilt rotation calculation
    const rX = -yPct * maxTilt * 1.5;
    const rY = xPct * maxTilt * 1.5;

    setRotateX(rX);
    setRotateY(rY);

    setGlarePosition({
      x: (mouseX / width) * 100,
      y: (mouseY / height) * 100,
      opacity: 0.3
    });
  };

  const handleMouseEnter = () => {
    if (disabled) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (disabled) return;
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setGlarePosition((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      style={{ perspective: `${perspective}px` }}
      className="w-full relative"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        animate={{
          rotateX,
          rotateY,
          scale: isHovered ? scaleOnHover : 1
        }}
        transition={{
          type: 'spring',
          stiffness: 280,
          damping: 22,
          mass: 0.6
        }}
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform'
        }}
        className={`relative ${className}`}
      >
        {children}

        {/* Optional Specular Light Overlay */}
        {showGlare && !disabled && (
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200 z-30 overflow-hidden"
            style={{
              opacity: glarePosition.opacity,
              background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 65%)`
            }}
          />
        )}
      </motion.div>
    </div>
  );
};

