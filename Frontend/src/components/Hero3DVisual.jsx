import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code, Trophy, Sparkles, Brain, Cpu, Terminal, Zap, ShieldCheck } from 'lucide-react';

/**
 * Hero3DVisual Component
 * An interactive 3D floating layered glass prism / neural hub visualizer
 * with hardware-accelerated 3D mouse perspective tracking and floating tech badges.
 */
export const Hero3DVisual = ({ isLight = false }) => {
  const [rotate, setRotate] = useState({ x: -8, y: 12 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotate({ x: -y * 20, y: x * 20 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: -8, y: 12 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-2xl mx-auto h-[260px] sm:h-[320px] flex items-center justify-center my-6 sm:my-8 cursor-pointer select-none"
      style={{ perspective: '1000px' }}
    >
      {/* 3D Main Scene Container */}
      <motion.div
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Back Ambient Glow Ring */}
        <div
          className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-[70px] pointer-events-none opacity-60"
          style={{
            background: isLight
              ? 'radial-gradient(circle, rgba(168,85,247,0.35) 0%, rgba(99,102,241,0.15) 100%)'
              : 'radial-gradient(circle, rgba(168,85,247,0.5) 0%, rgba(139,92,246,0.25) 100%)',
            transform: 'translateZ(-90px)'
          }}
        />

        {/* 3D Rotating Orbital Ring with Motion-compatible z & rotateX */}
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-dashed border-purple-400/40 pointer-events-none"
          style={{ z: -35, rotateX: 65, transformStyle: 'preserve-3d' }}
        />

        {/* Layer 1: Center Core Box */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ z: 25, transformStyle: 'preserve-3d' }}
          className={`w-48 h-48 sm:w-56 sm:h-56 rounded-3xl p-5 border shadow-2xl flex flex-col justify-between relative overflow-hidden ${
            isLight
              ? 'bg-white/95 border-purple-300/90 shadow-purple-900/15'
              : 'bg-[#1a094a]/95 border-purple-400/50 shadow-purple-950/90'
          }`}
        >
          {/* Top Row Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-400/30 flex items-center justify-center text-purple-400">
                <Brain className="w-4 h-4 text-purple-300" />
              </div>
              <div>
                <div className={`text-xs font-black tracking-wide ${isLight ? 'text-slate-900' : 'text-white'}`}>AI ENGINE</div>
                <div className={`text-[10px] ${isLight ? 'text-purple-700' : 'text-purple-300/80'}`}>Neural Matrix v4.2</div>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>

          {/* Middle Live Visual Metrics */}
          <div className="my-2 space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold">
              <span className={isLight ? 'text-slate-600' : 'text-purple-200/90'}>Code Precision</span>
              <span className="text-emerald-400 font-mono">99.4%</span>
            </div>
            <div className="w-full bg-black/20 rounded-full h-1.5 overflow-hidden border border-white/10">
              <div className="w-[94%] h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-emerald-400 rounded-full" />
            </div>

            <div className="flex justify-between text-[11px] font-bold pt-1">
              <span className={isLight ? 'text-slate-600' : 'text-purple-200/90'}>Mastery Velocity</span>
              <span className="text-amber-300 font-mono">4.8x Speed</span>
            </div>
          </div>

          {/* Bottom Footer Badge */}
          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] font-mono">
            <span className={isLight ? 'text-purple-800 font-bold' : 'text-purple-300'}>REALTIME TUTOR</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 fill-amber-400" /> ACTIVE
            </span>
          </div>
        </motion.div>

        {/* Layer 2: Floating 3D Badge (Top Left) */}
        <motion.div
          animate={{ y: [-6, 6, -6], x: [-4, 4, -4] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ z: 70 }}
          className={`absolute -top-3 left-4 sm:left-10 px-3.5 py-2 rounded-2xl border shadow-2xl flex items-center gap-2.5 z-20 ${
            isLight
              ? 'bg-white border-emerald-300/90 text-slate-900 shadow-emerald-900/15'
              : 'bg-[#150a36]/95 border-emerald-400/50 text-white shadow-black/50'
          }`}
        >
          <div className="w-7 h-7 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
            <Trophy className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-[10px] font-extrabold uppercase text-emerald-400 tracking-wider">Top 1% Rank</div>
            <div className={`text-xs font-bold ${isLight ? 'text-slate-800' : 'text-white'}`}>+12,450 XP Earned</div>
          </div>
        </motion.div>

        {/* Layer 3: Floating 3D Badge (Bottom Right) */}
        <motion.div
          animate={{ y: [6, -6, 6], x: [4, -4, 4] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ z: 80 }}
          className={`absolute -bottom-3 right-4 sm:right-10 px-3.5 py-2.5 rounded-2xl border shadow-2xl flex items-center gap-2.5 z-20 ${
            isLight
              ? 'bg-white border-amber-300/90 text-slate-900 shadow-amber-900/15'
              : 'bg-[#1b0840]/95 border-amber-400/50 text-white shadow-black/50'
          }`}
        >
          <div className="w-7 h-7 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
            <Code className="w-4 h-4 text-amber-300" />
          </div>
          <div>
            <div className="text-[10px] font-extrabold uppercase text-amber-300 tracking-wider">Interactive Playground</div>
            <div className={`text-xs font-bold ${isLight ? 'text-slate-800' : 'text-white'}`}>Live React & Python IDE</div>
          </div>
        </motion.div>

        {/* Layer 4: Floating Particle Pill (Center Top Right) */}
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ z: 50 }}
          className={`absolute top-8 right-2 sm:right-8 px-3 py-1.5 rounded-full border text-[11px] font-bold shadow-lg flex items-center gap-1.5 z-20 ${
            isLight
              ? 'bg-purple-100 border-purple-300 text-purple-900'
              : 'bg-[#210959]/95 border-purple-400/50 text-purple-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
          <span>Interactive 3D Workspace</span>
        </motion.div>

      </motion.div>
    </div>
  );
};

