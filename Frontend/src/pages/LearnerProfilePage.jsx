import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User,
  CreditCard,
  Settings,
  Bookmark,
  CheckCircle2,
  Lock,
  Building2,
  Bell,
  Moon,
  Shield,
  Save,
  Sparkles,
  Trash2,
  ArrowRight,
  Clock,
  Star,
  BookOpen
} from 'lucide-react';
import { allCourses } from '../data/extendedMockData';
import { UserAvatar } from '../components/UserAvatar';

/**
 * LearnerProfilePage Component
 * Full user profile page featuring sidebar tabs:
 * 1. Profile details preview and edit options
 * 2. Banking & Payment details edit (for refunds / reward payouts)
 * 3. Site setting config page (dark theme settings, notification preferences, security)
 * 4. Saved Courses & Wishlist
 */
export const LearnerProfilePage = ({
  user,
  savedCourseIds = [],
  onToggleBookmark,
  onNavigate,
  onSelectCourse,
  onDirectCheckout
}) => {
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'banking' | 'settings' | 'saved'
  const [showSaveToast, setShowSaveToast] = useState(false);

  // Filter actual saved courses
  const savedCourses = allCourses.filter((course) => savedCourseIds.includes(course.id));

  // Profile Form State
  const [fullName, setFullName] = useState(user?.name || 'Alex Johnson');
  const [email, setEmail] = useState(user?.email || 'alex.johnson@xcelerate.edu');
  const [phone, setPhone] = useState('+1 (555) 382-9011');
  const [bio, setBio] = useState('Full Stack UI Engineer focusing on React 19, WebGL, and LLM Orchestration.');
  const [role, setRole] = useState('Frontend UI Engineer');

  // Banking Details Form State
  const [bankName, setBankName] = useState('HDFC Bank');
  const [accountNumber, setAccountNumber] = useState('50100293847102');
  const [ifscCode, setIfscCode] = useState('HDFC0000240');
  const [upiId, setUpiId] = useState('alexrichard@okhdfc');

  // Site Settings Config State
  const [darkThemeIntensity, setDarkThemeIntensity] = useState('Midnight Violet (Default)');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-6 sm:py-10 px-3 sm:px-6 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-[#1b0a5c] via-[#2d1288] to-[#160847] rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-purple-500/20 shadow-2xl flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <UserAvatar
            src={user?.avatar}
            name={fullName}
            size="xl"
            isLight={false}
            statusDot="emerald"
          />

          <div className="text-center sm:text-left space-y-1 min-w-0">
            <h1 className="text-xl sm:text-2xl font-black text-white truncate">{fullName}</h1>
            <p className="text-xs text-purple-300 font-semibold">{role} • Learner Level 4</p>
            <div className="text-[11px] text-purple-300/70 truncate">{email}</div>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Sidebar Menu */}
          <aside className="lg:col-span-3 bg-[#150a3c] border border-purple-500/20 rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-2xl flex lg:flex-col overflow-x-auto scrollbar-none gap-2">
            <button
              onClick={() => setActiveTab('details')}
              className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'details'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-purple-200/80 hover:bg-white/5 bg-white/5 lg:bg-transparent'
              }`}
            >
              <User className="w-4 h-4 shrink-0" />
              <span>Personal Details</span>
            </button>

            <button
              onClick={() => setActiveTab('banking')}
              className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'banking'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-purple-200/80 hover:bg-white/5 bg-white/5 lg:bg-transparent'
              }`}
            >
              <CreditCard className="w-4 h-4 shrink-0" />
              <span>Banking Details</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-purple-200/80 hover:bg-white/5 bg-white/5 lg:bg-transparent'
              }`}
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span>Site Settings Config</span>
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`shrink-0 whitespace-nowrap lg:whitespace-normal lg:w-full flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'saved'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-purple-200/80 hover:bg-white/5 bg-white/5 lg:bg-transparent'
              }`}
            >
              <Bookmark className="w-4 h-4 shrink-0" />
              <span>Saved Courses</span>
            </button>
          </aside>

          {/* Right Main Form Section */}
          <main className="lg:col-span-9 bg-[#150a3c] border border-purple-500/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl">
            
            {/* Save Toast Notification */}
            {showSaveToast && (
              <div className="mb-6 bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Changes saved successfully to your Xcelerate profile!</span>
              </div>
            )}

            {/* TAB 1: Personal Details Edit */}
            {activeTab === 'details' && (
              <form onSubmit={handleSaveProfile} className="space-y-5 sm:space-y-6">
                <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2 border-b border-purple-500/20 pb-3">
                  <User className="w-5 h-5 text-purple-400 shrink-0" />
                  <span>Personal Profile Details</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Professional Title</label>
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-purple-200 mb-1">About Bio</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-xs text-white outline-none focus:border-purple-400"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Profile Changes</span>
                </button>
              </form>
            )}

            {/* TAB 2: Banking & Payment Details Edit */}
            {activeTab === 'banking' && (
              <form onSubmit={handleSaveProfile} className="space-y-5 sm:space-y-6">
                <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2 border-b border-purple-500/20 pb-3">
                  <Building2 className="w-5 h-5 text-indigo-400 shrink-0" />
                  <span>Banking & Refund Details Config</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Bank Name</label>
                    <input
                      type="text"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Bank Account Number</label>
                    <input
                      type="text"
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">IFSC Code</label>
                    <input
                      type="text"
                      value={ifscCode}
                      onChange={(e) => setIfscCode(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Primary UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Update Banking Credentials</span>
                </button>
              </form>
            )}

            {/* TAB 3: Site Settings Config */}
            {activeTab === 'settings' && (
              <div className="space-y-5 sm:space-y-6">
                <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2 border-b border-purple-500/20 pb-3">
                  <Settings className="w-5 h-5 text-amber-300 shrink-0" />
                  <span>Site Configuration & Theme Settings</span>
                </h2>

                <div className="space-y-3 sm:space-y-4 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/5 p-3.5 sm:p-4 rounded-2xl border border-white/10">
                    <div className="min-w-0 space-y-0.5">
                      <div className="font-bold text-white flex items-center gap-2">
                        <Moon className="w-4 h-4 text-purple-400 shrink-0" />
                        <span className="leading-snug">Aesthetic Dark Theme Mode</span>
                      </div>
                      <div className="text-purple-300/70 text-[11px] leading-tight">Deep violet/purple glowing ambient theme active</div>
                    </div>
                    <select
                      value={darkThemeIntensity}
                      onChange={(e) => setDarkThemeIntensity(e.target.value)}
                      className="bg-[#120738] border border-white/20 rounded-xl px-3 py-2 text-xs text-white outline-none w-full sm:w-auto shrink-0"
                    >
                      <option>Midnight Violet (Default)</option>
                      <option>Deep Space Obsidian</option>
                      <option>Neon Cyber Violet</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between gap-3 bg-white/5 p-3.5 sm:p-4 rounded-2xl border border-white/10">
                    <div className="min-w-0 space-y-0.5">
                      <div className="font-bold text-white flex items-center gap-2">
                        <Bell className="w-4 h-4 text-purple-400 shrink-0" />
                        <span className="leading-snug">Email Digest & Reminders</span>
                      </div>
                      <div className="text-purple-300/70 text-[11px] leading-tight">Get notified when live labs begin</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={emailNotifications}
                      onChange={(e) => setEmailNotifications(e.target.checked)}
                      className="w-5 h-5 accent-purple-500 rounded cursor-pointer shrink-0"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 bg-white/5 p-3.5 sm:p-4 rounded-2xl border border-white/10">
                    <div className="min-w-0 space-y-0.5">
                      <div className="font-bold text-white flex items-center gap-2">
                        <Shield className="w-4 h-4 text-purple-400 shrink-0" />
                        <span className="leading-snug">Two-Factor Authentication (2FA)</span>
                      </div>
                      <div className="text-purple-300/70 text-[11px] leading-tight">Enhanced account & payment safety</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={twoFactorAuth}
                      onChange={(e) => setTwoFactorAuth(e.target.checked)}
                      className="w-5 h-5 accent-purple-500 rounded cursor-pointer shrink-0"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Saved Courses & Wishlist */}
            {activeTab === 'saved' && (
              <div className="space-y-6">
                <div className="flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-3 border-b border-purple-500/20 pb-3.5 sm:pb-4">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                      <Bookmark className="w-5 h-5 text-amber-400 fill-amber-400 shrink-0" />
                      <span className="leading-tight">Library Wishlist & Saved Courses</span>
                    </h2>
                    <p className="text-[11px] sm:text-xs text-purple-300/70 mt-1 leading-snug">
                      Manage your saved curriculum tracks for quick access, enrollment, or review.
                    </p>
                  </div>
                  <span className="bg-purple-600/30 text-amber-300 border border-purple-400/30 px-3 py-1 rounded-full text-xs font-mono font-bold shrink-0 self-start sm:self-auto">
                    {savedCourses.length} Saved
                  </span>
                </div>

                {savedCourses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {savedCourses.map((course) => (
                      <div
                        key={course.id}
                        className="bg-white/5 border border-white/10 rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between space-y-3 hover:border-purple-400/40 transition-all"
                      >
                        <div className="flex gap-3 items-start min-w-0">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-purple-400/30 bg-purple-950/60 relative">
                            <img
                              src={course.banner}
                              alt={course.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400";
                              }}
                            />
                          </div>
                          <div className="space-y-1 min-w-0 flex-1">
                            <span className="inline-block bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-bold truncate max-w-full">
                              {course.category}
                            </span>
                            <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug">
                              {course.title}
                            </h3>
                            <div className="flex items-center gap-3 text-[11px] text-purple-300/70 pt-0.5">
                              <span className="flex items-center gap-1 text-amber-300 font-bold">
                                <Star className="w-3 h-3 fill-amber-300" />
                                {course.rating}
                              </span>
                              <span className="font-semibold text-white">${course.price}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 sm:gap-2 pt-2 border-t border-white/10 flex-wrap xs:flex-nowrap">
                          <button
                            onClick={() => {
                              if (onSelectCourse) onSelectCourse(course.id);
                            }}
                            className="flex-1 py-2 px-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-[11px] sm:text-xs transition-colors cursor-pointer text-center whitespace-nowrap shadow-md"
                          >
                            View Course
                          </button>
                          {onDirectCheckout && (
                            <button
                              onClick={() => onDirectCheckout(course.id)}
                              className="flex-1 xs:flex-none px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] sm:text-xs transition-colors cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap shadow-md"
                            >
                              <span>Enroll</span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                            </button>
                          )}
                          <button
                            onClick={() => onToggleBookmark && onToggleBookmark(course.id)}
                            title="Remove from Wishlist"
                            className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-purple-300 hover:text-rose-300 border border-white/10 transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white/5 p-8 rounded-2xl border border-white/10 text-center space-y-3">
                    <Bookmark className="w-10 h-10 text-amber-400/50 mx-auto" />
                    <div className="text-sm font-bold text-white">Your Library Wishlist is empty</div>
                    <p className="text-xs text-purple-300/70 max-w-sm mx-auto">
                      Explore the courses catalog and click the bookmark button on any course card to save it here for later!
                    </p>
                    <button
                      onClick={() => onNavigate && onNavigate('courses')}
                      className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-2"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Browse Courses Catalog</span>
                    </button>
                  </div>
                )}
              </div>
            )}

          </main>

        </div>

      </div>
    </div>
  );
};
