import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User,
  LayoutDashboard,
  MessageSquare,
  LogOut,
  ChevronDown,
  Sparkles,
  BookOpen,
  Trophy,
  Bookmark,
  GraduationCap,
  Users,
  Repeat,
  Wallet,
  Building2,
  ArrowLeftRight,
  ShieldCheck
} from 'lucide-react';

import { UserAvatar } from './UserAvatar';

/**
 * UserAvatarDropdown Component
 * Displays a miniature avatar icon at the top right when the user is logged in.
 * Features an interactive account role switcher (Learner <-> Tutor) and mode-adapted menu links.
 */
export const UserAvatarDropdown = ({
  user,
  onNavigate,
  onLogout,
  onSwitchRole,
  isLight = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const defaultUser = {
    name: 'Alex Johnson',
    email: 'alex.johnson@xcelerate.edu',
    role: 'Learner',
    avatar: null
  };

  const currentUser = user || defaultUser;
  const isTutor = currentUser.role === 'Tutor';

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative z-50 font-sans" ref={dropdownRef}>
      {/* Miniature Avatar Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full border transition-all cursor-pointer ${
          isLight
            ? 'bg-white border-purple-200 text-slate-900 hover:border-purple-300 shadow-sm'
            : 'bg-white/10 border-white/15 text-white hover:bg-white/20 shadow-md'
        }`}
      >
        {/* Avatar Image with Status Dot */}
        <UserAvatar
          src={currentUser.avatar}
          name={currentUser.name}
          size="sm"
          isLight={isLight}
          statusDot={isTutor ? 'amber' : 'emerald'}
        />

        {/* User First Name & Role Badge */}
        <div className="hidden sm:flex flex-col items-start text-left leading-none">
          <span className={`text-xs font-bold ${isLight ? 'text-slate-800' : 'text-purple-100'}`}>
            {currentUser.name.split(' ')[0]}
          </span>
          <span className={`text-[9px] font-bold ${isTutor ? 'text-amber-400' : 'text-purple-300'}`}>
            {isTutor ? 'Tutor' : 'Learner'}
          </span>
        </div>

        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''} ${isLight ? 'text-slate-500' : 'text-purple-300'}`} />
      </button>

      {/* Popover Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            className={`absolute right-0 top-full mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border p-2.5 shadow-2xl z-50 transition-all ${
              isLight
                ? 'bg-white border-purple-200 text-slate-900 shadow-purple-900/10'
                : 'bg-[#180845] border-purple-500/40 text-white shadow-purple-950/80'
            }`}
          >
            {/* User Profile Info Card Header */}
            <div className={`p-3 rounded-xl mb-2 flex items-center gap-3 ${
              isLight ? 'bg-purple-50/80 border border-purple-100' : 'bg-white/5 border border-white/10'
            }`}>
              <UserAvatar
                src={currentUser.avatar}
                name={currentUser.name}
                size="md"
                isLight={isLight}
              />
              <div className="overflow-hidden min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className={`font-bold text-sm truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>
                    {currentUser.name}
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                </div>
                <div className={`text-[11px] truncate ${isLight ? 'text-slate-500' : 'text-purple-300/80'}`}>
                  {currentUser.email}
                </div>
                <div className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  isTutor
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                    : 'bg-purple-500/20 text-purple-600 dark:text-purple-300'
                }`}>
                  {isTutor ? <ShieldCheck className="w-3 h-3 text-amber-400" /> : <GraduationCap className="w-3 h-3 text-purple-400" />}
                  <span>{isTutor ? 'Verified Tutor' : 'Active Learner'}</span>
                </div>
              </div>
            </div>

            {/* Account / Role Switcher Card */}
            <div className={`p-2.5 rounded-xl border mb-2.5 transition-all ${
              isLight
                ? 'bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200'
                : 'bg-gradient-to-r from-purple-950/80 to-indigo-950/80 border-purple-500/30'
            }`}>
              <div className="flex items-center justify-between text-[11px] font-bold mb-1.5 px-0.5">
                <span className={`flex items-center gap-1 ${isLight ? 'text-purple-900' : 'text-purple-200'}`}>
                  <ArrowLeftRight className="w-3 h-3 text-amber-400" />
                  <span>Switch Account Mode:</span>
                </span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono font-bold ${
                  isTutor ? 'bg-amber-400/20 text-amber-300' : 'bg-purple-500/20 text-purple-300'
                }`}>
                  {isTutor ? 'Tutor Mode' : 'Learner Mode'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1 bg-black/20 p-1 rounded-xl border border-white/10">
                <button
                  onClick={() => {
                    if (onSwitchRole) onSwitchRole('Learner');
                    setIsOpen(false);
                  }}
                  className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    !isTutor
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'text-purple-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  <span>Learner</span>
                </button>

                <button
                  onClick={() => {
                    if (onSwitchRole) onSwitchRole('Tutor');
                    setIsOpen(false);
                  }}
                  className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    isTutor
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md font-extrabold'
                      : 'text-purple-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span>Tutor</span>
                </button>
              </div>
            </div>

            {/* Menu Links Adapted to Active Role */}
            <div className="space-y-0.5">
              {!isTutor ? (
                /* Learner Links */
                <>
                  <button
                    onClick={() => {
                      onNavigate('lms-dashboard');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isLight ? 'hover:bg-purple-50 text-slate-700' : 'hover:bg-white/10 text-purple-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <LayoutDashboard className="w-4 h-4 text-purple-500" />
                      <span>LMS Portal</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('profile');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isLight ? 'hover:bg-purple-50 text-slate-700' : 'hover:bg-white/10 text-purple-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <User className="w-4 h-4 text-indigo-500" />
                      <span>My Learner Profile</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('community');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isLight ? 'hover:bg-purple-50 text-slate-700' : 'hover:bg-white/10 text-purple-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <MessageSquare className="w-4 h-4 text-emerald-500" />
                      <span>Community Hub</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('profile');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isLight ? 'hover:bg-purple-50 text-slate-700' : 'hover:bg-white/10 text-purple-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Bookmark className="w-4 h-4 text-amber-400" />
                      <span>Library Wishlist</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('courses');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isLight ? 'hover:bg-purple-50 text-slate-700' : 'hover:bg-white/10 text-purple-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <BookOpen className="w-4 h-4 text-amber-500" />
                      <span>Explore Courses</span>
                    </div>
                  </button>
                </>
              ) : (
                /* Tutor Links */
                <>
                  <button
                    onClick={() => {
                      onNavigate('tutor-dashboard');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isLight ? 'hover:bg-purple-50 text-slate-700' : 'hover:bg-white/10 text-purple-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <LayoutDashboard className="w-4 h-4 text-amber-400" />
                      <span>Tutor Dashboard</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('tutor-courses');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isLight ? 'hover:bg-purple-50 text-slate-700' : 'hover:bg-white/10 text-purple-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <BookOpen className="w-4 h-4 text-indigo-400" />
                      <span>My Courses Studio</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('tutor-students');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isLight ? 'hover:bg-purple-50 text-slate-700' : 'hover:bg-white/10 text-purple-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Users className="w-4 h-4 text-emerald-400" />
                      <span>Student Analytics</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('tutor-profile');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isLight ? 'hover:bg-purple-50 text-slate-700' : 'hover:bg-white/10 text-purple-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Wallet className="w-4 h-4 text-purple-400" />
                      <span>Banking & Wallet</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('tutor-community');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isLight ? 'hover:bg-purple-50 text-slate-700' : 'hover:bg-white/10 text-purple-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <MessageSquare className="w-4 h-4 text-amber-500" />
                      <span>Instructor Forum</span>
                    </div>
                  </button>
                </>
              )}
            </div>

            {/* Divider & Log Out */}
            <div className={`my-1.5 border-t ${isLight ? 'border-purple-100' : 'border-white/10'}`} />

            <button
              onClick={() => {
                setIsOpen(false);
                onLogout();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

