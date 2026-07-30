import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, Tv, BookOpen } from 'lucide-react';
import { StarSparkle } from './StarSparkle';
import { Tilt3DCard } from './Tilt3DCard';

/**
 * AwaitsSection Component
 * Displays the "Curious about what awaits you?" heading, the [Learning | Platform] pill tab toggle,
 * and the large interactive 3D tilted video card with central play button in dark theme.
 */
export const AwaitsSection = ({ onOpenVideo }) => {
  const [activeTab, setActiveTab] = useState('learning');

  return (
    <section className="py-12 px-4 max-w-5xl mx-auto text-center font-sans">
      
      {/* Top Heading Group with Decorative Sparkle Icon */}
      <div className="flex items-start justify-center gap-4 mb-4">
        <div className="mt-1 hidden sm:block">
          <StarSparkle size={38} color="#9333ea" />
        </div>
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
            Curious about what <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-200 to-amber-300">awaits</span> you?
          </h2>

          {/* Subtext Paragraph */}
          <p className="mt-3 text-purple-200/80 text-sm md:text-base leading-relaxed">
            Experience a modern learning platform built to inspire growth and lifelong learning. From
            your first lesson to your final certificate, we're here to support every step of your journey.
          </p>
        </div>
      </div>

      {/* Pill Toggle Buttons: [ Learning | Platform ] */}
      <div className="flex justify-center mt-6 mb-10">
        <div className="inline-flex p-1.5 rounded-full bg-white/5 border border-white/10 shadow-inner">
          <button
            onClick={() => setActiveTab('learning')}
            className={`px-6 py-2 rounded-full text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'learning'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-purple-200/70 hover:text-white'
            }`}
          >
            Learning
          </button>
          <button
            onClick={() => setActiveTab('platform')}
            className={`px-6 py-2 rounded-full text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'platform'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-purple-200/70 hover:text-white'
            }`}
          >
            Platform
          </button>
        </div>
      </div>

      {/* Interactive 3D Video Preview Card Container */}
      <div className="relative max-w-4xl mx-auto group">
        
        {/* Soft Background Radial Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-[28px] md:rounded-[36px] blur-2xl opacity-25 group-hover:opacity-45 transition duration-500 pointer-events-none" />

        <Tilt3DCard maxTilt={6} scaleOnHover={1.01} className="relative z-10 rounded-[24px] md:rounded-[32px] overflow-hidden">
          {/* Video Player Card */}
          <div
            onClick={onOpenVideo}
            className="relative w-full aspect-[16/9] bg-gradient-to-br from-[#291278] via-[#1b0a52] to-[#120538] rounded-[24px] md:rounded-[32px] shadow-2xl overflow-hidden cursor-pointer flex flex-col items-center justify-center border border-purple-400/30"
          >
            {/* Subtle Grid Pattern Graphic Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />

            {/* Top Left Active Tab Badge */}
            <div className="absolute top-3 left-3 sm:top-6 sm:left-6 flex items-center gap-1.5 sm:gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/10 text-white/90 text-[10px] sm:text-xs md:text-sm font-semibold">
              {activeTab === 'learning' ? (
                <>
                  <BookOpen className="w-4 h-4 text-purple-300" />
                  <span>Interactive Learning Environment</span>
                </>
              ) : (
                <>
                  <Tv className="w-4 h-4 text-indigo-300" />
                  <span>Platform Ecosystem Preview</span>
                </>
              )}
            </div>

            {/* Center Circular Play Button */}
            <motion.div
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-20 h-20 md:w-28 md:h-28 rounded-full bg-white flex items-center justify-center shadow-2xl group/play z-10"
            >
              <Play className="w-8 h-8 md:w-12 md:h-12 text-[#291278] fill-[#291278] ml-1.5 group-hover/play:scale-110 transition-transform" />
            </motion.div>

            {/* Bottom Bar: Watch Demo */}
            <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 bg-black/40 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/10 text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Click to Watch 2-Min Demo</span>
            </div>
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
};
