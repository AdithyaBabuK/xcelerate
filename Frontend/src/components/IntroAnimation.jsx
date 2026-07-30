import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, Trophy, ArrowRight } from 'lucide-react';

export const IntroAnimation = ({ onComplete, isLight = false }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING XCELERATE ENGINE...');

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const diff = Math.floor(Math.random() * 8) + 4;
        const next = Math.min(prev + diff, 100);

        if (next < 30) {
          setStatusText('INITIALIZING XCELERATE NEURAL ENGINE...');
        } else if (next < 60) {
          setStatusText('CONNECTING AI TUTOR & LEARNING TRACKS...');
        } else if (next < 90) {
          setStatusText('PREPARING GAMIFIED DASHBOARDS & LEADERBOARD...');
        } else {
          setStatusText('XCELERATE READY • WELCOME');
        }

        return next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      key="intro-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(12px)' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#0a031e] text-white font-sans select-none"
    >
      {/* Animated 3D Perspective Glowing Grid Background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-600/30 via-indigo-900/10 to-transparent"
        />
        {/* Grid Mesh lines with 3D perspective */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(168, 85, 247, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.12) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(2.5)',
            transformOrigin: 'top center'
          }}
        />
      </div>

      {/* Floating Ambient Glowing Orb */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.6, 0.35]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-purple-600/20 via-fuchsia-500/20 to-indigo-500/20 blur-[100px] pointer-events-none"
      />

      {/* Top Skip Button */}
      <button
        onClick={() => onComplete && onComplete()}
        className="absolute top-6 right-6 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-purple-200 hover:text-white transition-all cursor-pointer backdrop-blur-md z-20 flex items-center gap-1.5"
      >
        <span>Skip Intro</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      {/* Central 3D Logo Stage */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-md w-full">
        
        {/* 3D Rotating Logo Container */}
        <div className="relative w-28 h-28 mb-6 flex items-center justify-center" style={{ perspective: '600px' }}>
          {/* Outer Orbital Ring */}
          <motion.div
            animate={{ rotateZ: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-purple-400/50 shadow-[0_0_25px_rgba(168,85,247,0.3)]"
            style={{ rotateX: 20, transformStyle: 'preserve-3d' }}
          />

          {/* Middle Hex Ring */}
          <motion.div
            animate={{ rotateZ: -360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 rounded-full border border-indigo-400/40 border-t-purple-400 border-r-amber-400 shadow-[0_0_20px_rgba(99,102,241,0.4)]"
          />

          {/* Center 3D Core Badge */}
          <motion.div
            animate={{
              scale: [0.95, 1.05, 0.95]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-900 border border-purple-300/50 flex items-center justify-center text-white shadow-2xl relative overflow-hidden"
          >
            {/* Glossy light sheen sweep */}
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12"
            />

            {/* Styled X Logo Icon */}
            <div className="relative z-10 flex items-center justify-center">
              <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
                <path
                  d="M6 6L16 16L26 6M26 26L16 16L6 26"
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="16" cy="16" r="3" fill="#fbbf24" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Brand Title */}
        <h1 className="text-3xl font-black tracking-wider text-white mb-1 bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-indigo-300">
          XCELERATE
        </h1>

        <p className="text-[11px] font-mono tracking-widest text-purple-300 uppercase mb-8">
          AI-POWERED GAMIFIED LMS
        </p>

        {/* Progress Bar Container */}
        <div className="w-full bg-white/10 rounded-full h-2 p-0.5 border border-white/15 overflow-hidden relative mb-4 shadow-inner">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-amber-400 rounded-full relative"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-3 bg-white rounded-full shadow-[0_0_12px_#ffffff]" />
          </motion.div>
        </div>

        {/* Percentage & Status Text */}
        <div className="w-full flex items-center justify-between text-xs font-mono">
          <span className="text-purple-300/90 font-medium truncate max-w-[240px]">
            {statusText}
          </span>
          <span className="font-extrabold text-amber-300 text-sm ml-2">
            {progress}%
          </span>
        </div>

        {/* Features Mini Icons Pills */}
        <div className="flex items-center justify-center gap-2.5 mt-8">
          <div className="flex items-center gap-1 text-[11px] font-bold text-purple-200/80 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>AI Mentors</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-purple-200/80 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
            <Trophy className="w-3 h-3 text-emerald-400" />
            <span>Gamified XP</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-purple-200/80 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
            <Zap className="w-3 h-3 text-indigo-400" />
            <span>Live Coding</span>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

