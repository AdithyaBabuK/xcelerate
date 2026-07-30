import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, UserPlus } from 'lucide-react';
import { tutorDeckData } from '../data/mockData';

/**
 * JoinJourneySection Component
 * Displays the "Join Us with Our Journey" heading, an interactive 3D stacked deck of mentor cards
 * in dark theme, and the "Grow with Us" call-to-action button.
 */
export const JoinJourneySection = ({ onBecomeTutor }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % tutorDeckData.length);
  };

  const currentTutor = tutorDeckData[currentIndex];

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto font-sans">
      
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
          Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-200 to-amber-300">Us</span> with Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-200 to-amber-300">Journey</span>
        </h2>
        <p className="mt-3 text-purple-200/80 text-sm md:text-base leading-relaxed">
          Be part of a thriving ecosystem where passionate mentors guide curious minds towards real-world tech careers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Interactive 3D Stacked Card Deck */}
        <div className="lg:col-span-6 relative flex justify-center py-6">
          <div className="relative w-full max-w-sm h-[320px]">
            
            {/* Background Layered Ghost Cards */}
            <div className="absolute inset-x-4 top-8 bottom-0 bg-purple-900/40 rounded-3xl transform rotate-6 scale-95 border border-purple-500/20 shadow-md transition-all duration-300" />
            <div className="absolute inset-x-2 top-4 bottom-2 bg-purple-800/40 rounded-3xl transform -rotate-3 scale-[0.98] border border-purple-500/20 shadow-lg transition-all duration-300" />

            {/* Interactive Front Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTutor.id}
                initial={{ opacity: 0, rotateY: -30, scale: 0.9 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: 30, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={handleNextCard}
                className="absolute inset-0 bg-[#160940] rounded-3xl p-6 shadow-2xl border border-purple-500/30 flex flex-col justify-between cursor-pointer group hover:border-purple-400/50 transition-all text-white"
              >
                {/* Top Section: Avatar & Mentor Details */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={currentTutor.avatar}
                      alt={currentTutor.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-purple-400/40 shadow-md"
                    />
                    <div>
                      <h3 className="text-lg font-extrabold text-white group-hover:text-purple-300 transition-colors">
                        {currentTutor.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-purple-300 font-medium">
                        <span>⭐ {currentTutor.rating}</span>
                        <span>•</span>
                        <span>{currentTutor.studentsCount} Students</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-purple-200/80 leading-relaxed font-normal">
                    {currentTutor.description}
                  </p>
                </div>

                {/* Bottom Section */}
                <div className="flex items-center justify-between pt-4 border-t border-purple-500/20">
                  <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-bold shadow-sm">
                    <span>{currentTutor.roleTag}</span>
                  </div>
                  <span className="text-[11px] text-purple-300/60 font-medium flex items-center gap-1">
                    Click to next <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </div>

        {/* Right Column: "Grow with Us" CTA Column */}
        <div className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-amber-300">Grow</span> with Us
          </h2>
          <p className="text-purple-200/80 text-sm md:text-base leading-relaxed max-w-md mb-8 font-normal">
            Empower the next generation of engineers. Publish courses, conduct live labs, and earn top revenue through our transparent net banking portal.
          </p>

          <button
            onClick={onBecomeTutor}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-sm md:text-base shadow-xl shadow-purple-600/30 hover:shadow-purple-600/50 transition-all cursor-pointer"
          >
            <span>Become a Tutor</span>
            <UserPlus className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
