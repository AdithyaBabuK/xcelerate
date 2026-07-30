import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  LayoutDashboard,
  MessageSquare,
  User,
  GraduationCap,
  Sparkles,
  Search,
  ChevronDown,
  LogOut,
  Settings,
  ShieldAlert,
  Menu,
  X,
  Lock
} from 'lucide-react';
import { XcelerateLogoIcon } from './StarSparkle';
import { UserAvatarDropdown } from './UserAvatarDropdown';

/**
 * Navbar Component
 * Universal navigation bar rendered across pages in Xcelerate.
 * Supports guest mode vs logged-in user mode with miniature avatar dropdown.
 */
export const Navbar = ({
  activePage,
  onNavigate,
  onOpenAuth,
  theme = 'dark',
  isLoggedIn = false,
  user = null,
  onLogout,
  onSwitchRole
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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

  return (
    <header className={`sticky top-0 z-40 w-full backdrop-blur-xl border-b transition-colors duration-300 font-sans ${
      isLight
        ? 'bg-white/90 border-purple-200/80 text-slate-900 shadow-sm'
        : 'bg-[#120738]/90 border-purple-500/20 text-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Brand Logo & Name */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
            title="Return to Home"
          >
            <XcelerateLogoIcon size={26} />
            <span className={`text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${
              isLight
                ? 'from-purple-900 via-indigo-900 to-purple-800'
                : 'from-white via-purple-100 to-indigo-200'
            }`}>
              XCELERATE
            </span>
          </div>
        </div>

        {/* Desktop Center Navigation Links */}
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

        {/* Right Actions: Avatar or Auth CTA Buttons */}
        <div className="flex items-center gap-3">
          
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
            <div className="flex items-center gap-2">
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
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-md cursor-pointer ${
                  isLight
                    ? 'bg-purple-700 text-white hover:bg-purple-800 shadow-purple-700/20'
                    : 'bg-white text-[#1d0e57] hover:bg-purple-100'
                }`}
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-xl border ${
              isLight
                ? 'bg-purple-50 border-purple-200 text-purple-900'
                : 'bg-white/5 border-white/10 text-purple-200 hover:text-white'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden border-b px-4 py-4 space-y-2 overflow-hidden ${
              isLight
                ? 'bg-white border-purple-200 text-slate-900'
                : 'bg-[#160a45] border-purple-500/20 text-white'
            }`}
          >
            <div className={`text-[11px] font-semibold uppercase tracking-wider px-2 ${
              isLight ? 'text-purple-700' : 'text-purple-300'
            }`}>
              Navigation Menu
            </div>
            {navItems.map((item) => {
              const isLockedForGuest = !isLoggedIn && !item.isGuestAllowed;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-between ${
                    activePage === item.id
                      ? 'bg-purple-600 text-white'
                      : isLight
                        ? 'text-slate-700 hover:bg-purple-50'
                        : 'text-purple-200 hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  {isLockedForGuest && (
                    <span className="flex items-center gap-1 text-xs text-amber-400">
                      <Lock className="w-3.5 h-3.5" />
                      <span className="text-[10px] uppercase font-bold">Locked</span>
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

