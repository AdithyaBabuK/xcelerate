import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  BookOpen,
  CheckCircle2,
  Award,
  Calendar,
  BarChart3,
  Play,
  Clock,
  Sparkles,
  Download,
  ChevronRight,
  Flame
} from 'lucide-react';
import { allCourses, mockCertificates } from '../data/extendedMockData';

/**
 * LmsDashboardPage Component
 * Learner portal featuring side navigation menu with personal learning tabs:
 * Overview, Enrolled Courses, Completed, Certificates, Schedule, and Skill Analytics.
 */
export const LmsDashboardPage = ({ onResumeCourse }) => {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'courses' | 'completed' | 'certificates' | 'schedule' | 'analytics'

  const enrolledCourses = allCourses.slice(0, 3);
  const completedCourses = allCourses.slice(3, 5);

  const sidebarTabs = [
    { id: 'overview', label: 'Overview & Progress', icon: LayoutDashboard },
    { id: 'courses', label: 'In Progress Courses', icon: BookOpen },
    { id: 'completed', label: 'Completed Courses', icon: CheckCircle2 },
    { id: 'certificates', label: 'My Certificates', icon: Award },
    { id: 'schedule', label: 'Study Schedule', icon: Calendar },
    { id: 'analytics', label: 'Skill Analytics', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-8 px-4 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Navigation Menu */}
        <aside className="lg:col-span-3 bg-[#150a3c] border border-purple-500/20 rounded-3xl p-4 shadow-2xl space-y-2 lg:sticky top-24">
          <div className="hidden lg:block px-3 py-2 text-xs font-bold text-purple-300 uppercase tracking-wider">
            Learner Workspace
          </div>

          <nav className="flex flex-row lg:flex-col overflow-x-auto gap-2 pb-2 lg:pb-0 scrollbar-none">
            {sidebarTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 lg:shrink flex items-center gap-2 lg:gap-3 px-3.5 py-2.5 lg:px-4 lg:py-3 rounded-xl lg:rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                      : 'text-purple-200/80 bg-white/5 lg:bg-transparent hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-purple-400'}`} />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Daily Streak Card */}
          <div className="hidden lg:block mt-6 bg-gradient-to-br from-amber-500/15 to-orange-500/10 border border-amber-400/20 rounded-2xl p-4 text-center space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-amber-300 font-black text-sm">
              <Flame className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span>28 Day Study Streak!</span>
            </div>
            <p className="text-[11px] text-purple-200/80">Keep learning daily to earn top leaderboard rank.</p>
          </div>
        </aside>

        {/* Right Content Area */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Overview Tab View */}
          {(activeTab === 'overview' || activeTab === 'courses') && (
            <div className="space-y-6">
              
              {/* Metric Quick Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-[#150a3c] border border-purple-500/20 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-black text-white">3</div>
                  <div className="text-xs text-purple-300">Active Courses</div>
                </div>
                <div className="bg-[#150a3c] border border-purple-500/20 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-black text-purple-300">42 hrs</div>
                  <div className="text-xs text-purple-300">Time Spent</div>
                </div>
                <div className="bg-[#150a3c] border border-purple-500/20 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-black text-amber-300">2</div>
                  <div className="text-xs text-purple-300">Certificates Earned</div>
                </div>
                <div className="bg-[#150a3c] border border-purple-500/20 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-black text-emerald-400">#4</div>
                  <div className="text-xs text-purple-300">Global Rank</div>
                </div>
              </div>

              {/* In Progress Courses List */}
              <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-purple-400" />
                    <span>In Progress Courses</span>
                  </h2>
                </div>

                <div className="space-y-4">
                  {enrolledCourses.map((course, idx) => {
                    const progressVal = [65, 40, 85][idx] || 50;
                    return (
                      <div
                        key={course.id}
                        className="bg-[#190c48] border border-purple-500/20 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 hover:border-purple-400/30 transition-all"
                      >
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                          <img
                            src={course.banner}
                            alt={course.title}
                            referrerPolicy="no-referrer"
                            className="w-16 h-14 rounded-xl object-cover shrink-0"
                          />
                          <div className="space-y-1">
                            <h3 className="text-sm font-bold text-white line-clamp-1">{course.title}</h3>
                            <div className="text-xs text-purple-300">{course.instructor} • Module 2/6</div>
                            
                            {/* Progress bar */}
                            <div className="w-full sm:w-48 h-2 bg-black/40 rounded-full overflow-hidden mt-2">
                              <div
                                style={{ width: `${progressVal}%` }}
                                className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                          <span className="text-xs font-extrabold text-purple-300 font-mono">
                            {progressVal}%
                          </span>
                          <button
                            onClick={() => onResumeCourse(course.id)}
                            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors cursor-pointer flex items-center gap-1.5"
                          >
                            <Play className="w-3.5 h-3.5 fill-white" />
                            <span>Resume</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* Completed Courses Tab View */}
          {activeTab === 'completed' && (
            <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-6">
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Completed Courses & Badges</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {completedCourses.map((course) => (
                  <div key={course.id} className="bg-[#190c48] border border-emerald-500/30 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold">
                        100% Completed
                      </span>
                      <Award className="w-5 h-5 text-amber-300" />
                    </div>
                    <h3 className="text-sm font-bold text-white">{course.title}</h3>
                    <p className="text-xs text-purple-200/70">{course.instructor}</p>
                    <button
                      onClick={() => setActiveTab('certificates')}
                      className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-purple-200"
                    >
                      View Certificate
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certificates Tab View */}
          {activeTab === 'certificates' && (
            <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-6">
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-300" />
                <span>Verified Credentials & Certificates</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mockCertificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="bg-gradient-to-br from-[#1d0e57] to-[#120738] border border-purple-400/30 rounded-2xl p-6 shadow-2xl space-y-4 relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
                      <div className="text-xs font-mono text-purple-300">Credential ID: {cert.credentialId}</div>
                      <Sparkles className="w-4 h-4 text-amber-300" />
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                        Certificate of Completion
                      </div>
                      <h3 className="text-base font-black text-white">{cert.courseTitle}</h3>
                      <div className="text-xs text-purple-200/80">Issued to: Alex Richard</div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-purple-300 pt-2">
                      <span>Date: {cert.issueDate}</span>
                      <span className="text-amber-300 font-bold">{cert.grade}</span>
                    </div>

                    <button
                      onClick={() => alert(`Downloading Certificate PDF for ${cert.courseTitle}`)}
                      className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF Certificate</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Study Schedule Tab View */}
          {activeTab === 'schedule' && (
            <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-6">
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-400" />
                <span>Upcoming Classes & Live Mentor Labs</span>
              </h2>

              <div className="space-y-3">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-amber-300">Today, 4:00 PM EST</div>
                    <h3 className="text-sm font-bold text-white">Live Q&A: Fine-tuning LLaMA 3.1 with QLoRA</h3>
                    <div className="text-xs text-purple-300">Host: Dr. David Reynolds</div>
                  </div>
                  <button className="px-4 py-2 rounded-xl bg-purple-600 text-xs font-bold">
                    Join Zoom Lab
                  </button>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-purple-300">Tomorrow, 2:00 PM EST</div>
                    <h3 className="text-sm font-bold text-white">Project Feedback: WebGL Canvas Shaders</h3>
                    <div className="text-xs text-purple-300">Host: Aneeta Manuel</div>
                  </div>
                  <button className="px-4 py-2 rounded-xl bg-white/10 text-xs font-bold">
                    Set Reminder
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Skill Analytics Tab View */}
          {activeTab === 'analytics' && (
            <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-6">
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                <span>AI Skill Competency Radar</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Generative AI & Prompt Engineering</span>
                    <span className="text-purple-300">88%</span>
                  </div>
                  <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 w-[88%]" />
                  </div>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>React 19 & Next.js Architecture</span>
                    <span className="text-indigo-300">92%</span>
                  </div>
                  <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-[92%]" />
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>

      </div>
    </div>
  );
};
