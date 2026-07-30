import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, UserPlus, CheckCircle2, Sparkles } from 'lucide-react';

/**
 * TutorModal Component
 * Displays an application modal form allowing users to submit interest in becoming a tutor mentor on Xcelerate.
 */
export const TutorModal = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('UI/UX & Product Design');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {/* Dark backdrop overlay with blur */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-[#1d0f57] border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl text-white overflow-hidden"
        >
          {/* Top Right Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center mb-2 border border-purple-400/30">
              <UserPlus className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-extrabold text-white">Become a Mentor</h3>
            <p className="text-xs text-purple-200/80 mt-1">
              Share your expertise and inspire the next generation of engineers
            </p>
          </div>

          {submitted ? (
            /* Application Submission Confirmation View */
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
              <h4 className="text-xl font-bold text-white">Application Received!</h4>
              <p className="text-xs text-purple-200">Our academic team will review your profile and get back to you shortly.</p>
            </div>
          ) : (
            /* Application Inputs Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-purple-200 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aneeta Manuel"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-purple-300/40 outline-none focus:border-purple-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-purple-200 mb-1">Department Specialization</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full bg-[#27156e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-purple-400 transition-colors"
                >
                  <option value="UI/UX & Product Design">UI/UX & Product Design</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Frontend Engineering">Frontend Engineering</option>
                  <option value="Cloud Architect & DevOps">Cloud Architect & DevOps</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-purple-200 mb-1">Portfolio or LinkedIn URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://linkedin.com/in/profile"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-purple-300/40 outline-none focus:border-purple-400 transition-colors"
                />
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg shadow-purple-600/30 transition-all cursor-pointer mt-2"
              >
                Submit Application
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
