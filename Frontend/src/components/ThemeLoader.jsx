import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Brain, Cpu, Zap, RefreshCw } from 'lucide-react';

/**
 * ThemeLoader Component
 * Sleek, theme-aware 3D orbital loading spinner and progress indicator.
 * Adapts seamlessly to both Light and Dark themes.
 */
export const ThemeLoader = ({
  size = 'md', // 'sm' | 'md' | 'lg' | 'fullscreen'
  text = 'LOADING XCELERATE MODULES...',
  subtext = 'Optimizing neural learning path',
  isLight = false,
  showBadge = true
}) => {
  // Dimensions map
  const sizeMap = {
    sm: { container: 'w-8 h-8', ring: 'w-8 h-8', core: 'w-4 h-4', iconSize: 12, text: 'text-[11px]' },
    md: { container: 'w-16 h-16', ring: 'w-16 h-16', core: 'w-8 h-8', iconSize: 16, text: 'text-xs' },
    lg: { container: 'w-24 h-24', ring: 'w-24 h-24', core: 'w-12 h-12', iconSize: 22, text: 'text-sm' },
    fullscreen: { container: 'w-28 h-28', ring: 'w-28 h-28', core: 'w-14 h-14', iconSize: 26, text: 'text-sm' }
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  const content = (
    <div className="flex flex-col items-center justify-center text-center p-4 select-none">
      {/* 3D Orbital Spinner Stage */}
      <div className={`relative ${currentSize.container} mb-4 flex items-center justify-center`} style={{ perspective: '500px' }}>
        
        {/* Outer Orbital Dashed Ring */}
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className={`absolute inset-0 rounded-full border-2 border-dashed ${
            isLight ? 'border-purple-500/50' : 'border-purple-400/60'
          }`}
          style={{ rotateX: 25, transformStyle: 'preserve-3d' }}
        />

        {/* Counter-Rotating Colored Accent Ring */}
        <motion.div
          animate={{ rotateZ: -360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className={`absolute inset-1 rounded-full border-2 ${
            isLight
              ? 'border-indigo-500/30 border-t-purple-600 border-r-amber-500'
              : 'border-indigo-400/30 border-t-purple-400 border-r-amber-400'
          }`}
        />

        {/* Glowing Pulse Center Badge */}
        <motion.div
          animate={{ scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className={`${currentSize.core} rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg relative overflow-hidden`}
        >
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12"
          />
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
        </motion.div>
      </div>

      {/* Main Label */}
      {text && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className={`font-mono font-bold tracking-wider ${currentSize.text} ${
            isLight ? 'text-purple-900' : 'text-purple-200'
          }`}
        >
          {text}
        </motion.p>
      )}

      {/* Subtext */}
      {subtext && (
        <p className={`text-[11px] font-medium mt-1 ${isLight ? 'text-slate-600' : 'text-purple-300/70'}`}>
          {subtext}
        </p>
      )}

      {/* Feature pill badge */}
      {showBadge && size !== 'sm' && (
        <div className={`mt-3 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide flex items-center gap-1.5 border ${
          isLight
            ? 'bg-purple-100/80 border-purple-300 text-purple-800'
            : 'bg-purple-900/40 border-purple-500/30 text-amber-300'
        }`}>
          <Zap className="w-3 h-3 text-amber-400" />
          <span>AI Engine Syncing</span>
        </div>
      )}
    </div>
  );

  if (size === 'fullscreen') {
    return (
      <div className={`fixed inset-0 z-[9990] flex items-center justify-center backdrop-blur-xl transition-colors duration-300 ${
        isLight ? 'bg-white/85 text-slate-900' : 'bg-[#0a031e]/90 text-white'
      }`}>
        {content}
      </div>
    );
  }

  return content;
};
