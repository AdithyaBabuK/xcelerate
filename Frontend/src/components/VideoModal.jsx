import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, Sparkles, CheckCircle } from 'lucide-react';

/**
 * VideoModal Component
 * Renders an interactive full-screen video overlay featuring play/pause controls,
 * custom progress bar scrubbing, volume toggling, and 1080p HD status indicators.
 */
export const VideoModal = ({ isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(35);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {/* Semi-transparent dark backdrop overlay with backdrop blur */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl bg-[#1d0e57] border border-purple-500/30 rounded-3xl overflow-hidden shadow-2xl text-white"
        >
          {/* Modal Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-purple-500/20 bg-[#160a45]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-sm md:text-base">Xcelerate Platform Walkthrough</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 16:9 Video Player Viewport */}
          <div className="relative aspect-[16/9] bg-gradient-to-br from-[#2c1388] via-[#1b0a5c] to-[#0d0430] flex flex-col items-center justify-center p-6 overflow-hidden">
            
            {/* Canvas Graphics inside player viewport */}
            <div className="text-center space-y-4 max-w-lg z-10">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 rounded-2xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center mx-auto"
              >
                <Sparkles className="w-8 h-8 text-yellow-300" />
              </motion.div>
              <h4 className="text-xl font-black text-white">Experience AI-Driven Personalized Growth</h4>
              <p className="text-xs text-purple-200/80 leading-relaxed">
                Watch how Xcelerate customizes learning modules, tracks skill milestones, and connects you with world-class mentors.
              </p>
            </div>

            {/* Custom Interactive Video Controls Bar */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 flex flex-col gap-2">
              {/* Scrubbable Progress Bar */}
              <div
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  setProgress((clickX / rect.width) * 100);
                }}
                className="w-full h-2 bg-white/20 rounded-full cursor-pointer overflow-hidden relative"
              >
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full transition-all"
                />
              </div>

              {/* Player Control Action Buttons */}
              <div className="flex items-center justify-between text-xs text-purple-200 mt-1">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <span>02:15 / 04:30</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="bg-purple-500/30 px-2 py-0.5 rounded text-[10px] font-bold border border-purple-400/20">
                    1080p HD
                  </span>
                  <button className="hover:text-white transition-colors cursor-pointer">
                    <Maximize className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
