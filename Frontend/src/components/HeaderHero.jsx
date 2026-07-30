import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, ArrowRight, UserCheck, Lock } from 'lucide-react';
import { StarSparkle, XcelerateLogoIcon } from './StarSparkle';
import { partnerLogos, sampleCourses } from '../data/mockData';
import { UserAvatarDropdown } from './UserAvatarDropdown';
import { Hero3DVisual } from './Hero3DVisual';
import { Tilt3DCard } from './Tilt3DCard';

/**
 * HeaderHero Component
 * Renders the top deep-purple curved container with logo, nav buttons, AI tag, hero headline,
 * search input pill with live dropdown popover, animated chevrons, and partner brands shelf.
 */
export const HeaderHero = ({
  onOpenAuth,
  onSearchCourse,
  activePage = 'home',
  onNavigate,
  theme = 'dark',
  isLoggedIn = false,
  user = null,
  onLogout,
  onSwitchRole
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const isLight = theme === 'light';

  const isTutorRole = isLoggedIn && user?.role === 'Tutor';

  const navItems = isTutorRole
    ? [
        { id: 'tutor-dashboard', label: 'Tutor Studio', isGuestAllowed: false },
        { id: 'tutor-courses', label: 'Course Studio', isGuestAllowed: false },
        { id: 'tutor-students', label: 'Student Roster', isGuestAllowed: false },
        { id: 'tutor-community', label: 'Instructor Forum', isGuestAllowed: false },
        { id: 'tutor-profile', label: 'Earnings & Wallet', isGuestAllowed: false }
      ]
    : [
        { id: 'courses', label: 'Courses Catalog', isGuestAllowed: true },
        { id: 'leaderboard', label: 'Leaderboard', isGuestAllowed: true },
        { id: 'lms-dashboard', label: 'LMS Portal', isGuestAllowed: false },
        { id: 'community', label: 'Community', isGuestAllowed: false },
        { id: 'profile', label: 'My Profile', isGuestAllowed: false }
      ];

  const filteredCourses = searchQuery.trim()
    ? sampleCourses.filter(c =>
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className={`relative w-full font-sans overflow-hidden transition-colors duration-300 ${isLight ? 'text-slate-900' : 'text-white'}`}>
      {/* Outer Curved Gradient Container */}
      <div className={`relative rounded-b-[40px] md:rounded-b-[60px] pt-4 pb-20 px-4 md:px-8 shadow-2xl transition-all duration-300 ${
        isLight
          ? 'bg-gradient-to-b from-[#f3e8ff] via-[#eef2ff] to-[#f8fafc] border-b border-purple-200/80 shadow-purple-900/5'
          : 'bg-gradient-to-b from-[#211166] via-[#2d148e] to-[#1a0c52] border-b border-purple-500/20'
      }`}>
        
        {/* Subtle Orbit Ring Graphics in Background */}
        <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] md:w-[900px] md:h-[450px] rounded-[100%] rotate-[-12deg] pointer-events-none ${
          isLight ? 'border border-purple-300/30' : 'border border-purple-400/10'
        }`} />
        <div className={`absolute top-1/3 left-1/2 -translate-x-1/2 w-[450px] h-[220px] md:w-[700px] md:h-[350px] rounded-[100%] rotate-[-12deg] pointer-events-none ${
          isLight ? 'border border-indigo-300/30' : 'border border-indigo-300/10'
        }`} />

        {/* Floating Animated Star Sparkles */}
        <div className="absolute top-12 left-[10%] opacity-80">
          <StarSparkle size={32} color={isLight ? "#7c3aed" : "#ffffff"} />
        </div>
        <div className="absolute top-28 right-[12%] opacity-90">
          <StarSparkle size={48} color={isLight ? "#6d28d9" : "#ffffff"} />
        </div>
        <div className="absolute bottom-16 left-[18%] opacity-70">
          <StarSparkle size={24} color={isLight ? "#8b5cf6" : "#ffffff"} />
        </div>

        {/* Floating Top Navigation Notch Bar */}
        <div className={`max-w-6xl mx-auto flex items-center justify-between py-2.5 px-3.5 sm:px-6 rounded-full backdrop-blur-md shadow-lg relative z-50 transition-all ${
          isLight
            ? 'bg-white/80 border border-purple-200/80 shadow-purple-900/5'
            : 'bg-white/5 border border-white/10 shadow-lg'
        }`}>
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div
              onClick={() => onNavigate && onNavigate('home')}
              className="flex items-center gap-2.5 cursor-pointer group"
              title="Return to Home"
            >
              <XcelerateLogoIcon size={26} />
              <span className={`text-xl md:text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${
                isLight
                  ? 'from-purple-900 via-indigo-900 to-purple-800'
                  : 'from-white via-purple-100 to-white'
              }`}>
                XCELERATE
              </span>
            </div>
          </div>

          {/* Center Navigation Links */}
          {onNavigate && (
            <nav className={`hidden lg:flex items-center gap-1 p-1 rounded-full border ${
              isLight ? 'bg-purple-100/60 border-purple-200/60' : 'bg-white/5 border-white/10'
            }`}>
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                const isLockedForGuest = !isLoggedIn && !item.isGuestAllowed;

                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                        : isLight
                          ? 'text-purple-900/80 hover:text-purple-950 hover:bg-white'
                          : 'text-purple-200/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isLockedForGuest && (
                      <Lock className="w-3 h-3 text-amber-400 opacity-80" />
                    )}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right Actions: Avatar or Auth CTA Buttons */}
          <div className="flex items-center gap-2 md:gap-3">
            {isLoggedIn ? (
              /* Logged in Miniature Avatar Dropdown */
              <UserAvatarDropdown
                user={user}
                onNavigate={onNavigate}
                onLogout={onLogout}
                onSwitchRole={onSwitchRole}
                isLight={isLight}
              />
            ) : (
              /* Auth CTA Buttons for Guests */
              <>
                <button
                  onClick={() => onOpenAuth('login')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    isLight
                      ? 'text-purple-900 hover:text-purple-950 hover:bg-purple-100'
                      : 'text-purple-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => onOpenAuth('signup')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-md hover:shadow-lg cursor-pointer ${
                    isLight
                      ? 'bg-purple-700 text-white hover:bg-purple-800 shadow-purple-700/20'
                      : 'bg-white text-[#211166] hover:bg-purple-100'
                  }`}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>

        {/* Main Hero Center Column */}
        <div className="max-w-4xl mx-auto text-center mt-8 sm:mt-12 md:mt-16 relative z-10 flex flex-col items-center">
          
          {/* Top Pill Tag: "Ai & Goal Driven Engine" */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full backdrop-blur-md text-xs md:text-sm font-semibold tracking-wide mb-6 ${
              isLight
                ? 'bg-white border border-purple-200 text-purple-900 shadow-sm'
                : 'bg-white/10 border border-white/15 text-purple-200 shadow-inner'
            }`}
          >
            <Sparkles className={`w-4 h-4 animate-pulse ${isLight ? 'text-amber-500' : 'text-yellow-300'}`} />
            <span>Ai & Goal Driven Engine</span>
          </motion.div>

          {/* Hero Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.15] ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}
          >
            Engineered for <br className="hidden sm:inline" />
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${
              isLight
                ? 'from-purple-700 via-indigo-600 to-purple-800'
                : 'from-white via-purple-200 to-indigo-200'
            }`}>
              Personalized Learning
            </span>
          </motion.h1>

          {/* Hero Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`mt-4 sm:mt-6 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-normal ${
              isLight ? 'text-slate-600 font-medium' : 'text-purple-200/90'
            }`}
          >
            Accelerate your tech career with project-driven learning, AI mentor assistance, interactive coding challenges, and recognized industry certification tracks.
          </motion.p>

          {/* Interactive 3D Neural Visualizer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="w-full"
          >
            <Hero3DVisual isLight={isLight} />
          </motion.div>

          {/* Interactive Search Bar matching "Explore the Worth 🔍" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="relative w-full max-w-xl mt-8 z-40"
          >
            <div className={`relative flex items-center rounded-full p-2 transition-all ${
              isLight
                ? 'bg-white border border-purple-200/90 shadow-xl shadow-purple-900/5 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-400/20'
                : 'bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl focus-within:border-purple-300 focus-within:ring-2 focus-within:ring-purple-400/30'
            }`}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                placeholder="Explore the Worth..."
                className={`w-full bg-transparent px-5 py-2.5 text-sm md:text-base outline-none font-medium ${
                  isLight ? 'text-slate-900 placeholder-slate-400' : 'text-white placeholder-purple-200/70'
                }`}
              />
              <button
                onClick={() => onSearchCourse && onSearchCourse(searchQuery)}
                className={`flex items-center justify-center p-3 rounded-full transition-colors shadow-md cursor-pointer shrink-0 ${
                  isLight
                    ? 'bg-purple-600 hover:bg-purple-700 text-white'
                    : 'bg-white text-[#211166] hover:bg-purple-100'
                }`}
              >
                <Search className={`w-5 h-5 ${isLight ? 'text-white' : 'text-[#211166]'}`} />
              </button>
            </div>

            {/* Live Search Results Popover */}
            <AnimatePresence>
              {isSearchFocused && searchQuery.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`absolute left-0 right-0 top-full mt-3 rounded-2xl p-4 shadow-2xl text-left z-50 backdrop-blur-xl border ${
                    isLight
                      ? 'bg-white border-purple-200 text-slate-900'
                      : 'bg-[#1d0e57] border-purple-500/30 text-white'
                  }`}
                >
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-2 px-2 ${
                    isLight ? 'text-purple-700' : 'text-purple-300'
                  }`}>
                    Search Results ({filteredCourses.length})
                  </div>
                  {filteredCourses.length > 0 ? (
                    <div className="space-y-2">
                      {filteredCourses.map((course) => (
                        <div
                          key={course.id}
                          className={`p-3 rounded-xl cursor-pointer transition-colors flex items-center justify-between ${
                            isLight ? 'hover:bg-purple-50' : 'hover:bg-white/10'
                          }`}
                        >
                          <div>
                            <div className={`text-sm font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{course.title}</div>
                            <div className={`text-xs ${isLight ? 'text-slate-500' : 'text-purple-300'}`}>{course.category} • {course.level}</div>
                          </div>
                          <ArrowRight className={`w-4 h-4 ${isLight ? 'text-purple-600' : 'text-purple-300'}`} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className={`text-sm p-3 text-center ${isLight ? 'text-slate-500' : 'text-purple-300/70'}`}>
                      No matching courses found for "{searchQuery}"
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Animated Down Chevrons Indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-8 flex flex-col items-center gap-0.5 opacity-80"
          >
            <svg width="20" height="24" viewBox="0 0 20 24" fill="none" className={isLight ? "text-purple-600" : "text-purple-200"}>
              <path d="M4 4L10 10L16 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 10L10 16L16 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
              <path d="M4 16L10 22L16 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
            </svg>
          </motion.div>

        </div>

        {/* Partner Organizations Glass Pill Shelf */}
        <div className="max-w-4xl mx-auto mt-10 relative z-10">
          <div className={`rounded-full py-3.5 px-6 shadow-xl flex items-center justify-around flex-wrap gap-4 md:gap-8 backdrop-blur-xl border ${
            isLight
              ? 'bg-white/90 border-purple-200/90 shadow-purple-900/5'
              : 'bg-white/10 border-white/15'
          }`}>
            {partnerLogos.map((brand) => (
              <span
                key={brand}
                className={`font-bold text-sm md:text-base tracking-wider transition-colors ${
                  isLight ? 'text-slate-700 hover:text-purple-900' : 'text-white/80 hover:text-white'
                }`}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Supporting Text Banner below Hero Container */}
      <div className="text-center py-10 px-4">
        <p className={`text-sm md:text-base font-semibold tracking-wide ${
          isLight ? 'text-slate-500' : 'text-gray-400'
        }`}>
          Supporting Learning Across Organizations
        </p>
      </div>
    </div>
  );
};
