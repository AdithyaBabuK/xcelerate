import React from 'react';
import { motion } from 'motion/react';
import { StarSparkle } from './StarSparkle';

/**
 * MilestonesSection Component
 * Displays the "Our Milestones" heading with three offset glassmorphism metric cards in magnificent dark theme:
 * 99% Learner Satisfaction, 98% Completion Rate, and 85% Placement Completed.
 */
export const MilestonesSection = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto relative overflow-hidden font-sans">
      
      {/* Floating Decorative Purple Stars */}
      <div className="absolute top-8 right-12 opacity-80 hidden md:block">
        <StarSparkle size={44} color="#a855f7" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Heading & Description */}
        <div className="lg:col-span-5 text-center lg:text-left">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-200 to-amber-300">Milestones</span>
          </h2>
          <p className="mt-4 text-purple-200/80 text-sm md:text-base leading-relaxed">
            Empowering thousands of ambitious learners through industry-vetted courses, hands-on project feedback, and dedicated mentorship support.
          </p>
        </div>

        {/* Right Column: Offset 3D Glass Metric Cards Grid */}
        <div className="lg:col-span-7 relative flex flex-col md:flex-row items-center justify-center gap-6 py-6">
          
          {/* Main Hero Card: 99% Learner Satisfaction */}
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="w-full md:w-72 bg-gradient-to-b from-[#25106e] via-[#331498] to-[#1e0a58] text-white p-8 rounded-[32px] shadow-2xl border border-purple-400/30 z-20 relative transform md:-translate-y-4"
          >
            <div className="text-6xl md:text-7xl font-black text-amber-300 tracking-tight mb-2">
              99%
            </div>
            <h3 className="text-xl font-extrabold text-white mb-2">
              Learner Satisfaction
            </h3>
            <p className="text-xs text-purple-200/80 leading-relaxed font-normal">
              Continuously rated as top-tier by thousands of engineers and tech leaders.
            </p>
          </motion.div>

          {/* Stacked Secondary Cards Column */}
          <div className="w-full md:w-64 flex flex-col gap-6">
            
            {/* Card: 98% Completion Rate */}
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-[#150a3c] p-6 rounded-[28px] shadow-xl border border-purple-500/20"
            >
              <div className="text-4xl font-black text-purple-300 tracking-tight mb-1">
                98%
              </div>
              <h4 className="text-sm font-bold text-white mb-1">
                Completion Rate
              </h4>
              <p className="text-xs text-purple-200/70 leading-relaxed">
                Project-driven milestones keep learners engaged until graduation.
              </p>
            </motion.div>

            {/* Card: 85% Placement Completed */}
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-[#150a3c] p-6 rounded-[28px] shadow-xl border border-purple-500/20"
            >
              <div className="text-4xl font-black text-purple-300 tracking-tight mb-1">
                85%
              </div>
              <h4 className="text-sm font-bold text-white mb-1">
                Placement Completed
              </h4>
              <p className="text-xs text-purple-200/70 leading-relaxed">
                Direct hiring pipelines with top AI and cloud partner firms.
              </p>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
