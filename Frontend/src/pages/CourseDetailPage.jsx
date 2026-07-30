import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Star,
  Clock,
  BookOpen,
  CheckCircle2,
  Play,
  ShieldCheck,
  CreditCard,
  Users,
  Award,
  Sparkles,
  Bookmark
} from 'lucide-react';
import { allCourses } from '../data/extendedMockData';

/**
 * CourseDetailPage Component
 * Renders selected course details including full description, price breakdown, syllabus modules,
 * instructor bio, student testimonials, video preview trigger, bookmark wishlist toggle, and Net Banking Checkout CTA.
 */
export const CourseDetailPage = ({
  courseId,
  onBack,
  onOpenCheckout,
  onOpenVideoPreview,
  savedCourseIds = [],
  onToggleBookmark,
  isLoggedIn = false
}) => {
  const course = allCourses.find((c) => c.id === courseId) || allCourses[0];
  const isSaved = savedCourseIds.includes(course.id);

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-8 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Navigation Back Button & Wishlist toggle */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-purple-200 hover:text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Courses Catalog</span>
          </button>

          {isLoggedIn && (
            <button
              onClick={() => onToggleBookmark && onToggleBookmark(course.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                isSaved
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-400/20'
                  : 'bg-white/5 border-white/10 text-purple-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-slate-950' : ''}`} />
              <span>{isSaved ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
            </button>
          )}
        </div>

        {/* Hero Course Overview Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Category & Badge Row */}
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-bold">
                {course.category}
              </span>
              <span className="px-3.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-bold">
                {course.level} Level
              </span>
            </div>

            {/* Course Title */}
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              {course.title}
            </h1>

            {/* Description */}
            <p className="text-purple-200/80 text-sm md:text-base leading-relaxed">
              {course.description}
            </p>

            {/* Rating & Stats Bar */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs md:text-sm text-purple-200">
              <div className="flex items-center gap-1.5 font-bold text-amber-300">
                <Star className="w-4 h-4 fill-amber-300" />
                <span>{course.rating} ({course.reviewsCount || 300}+ Reviews)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-purple-400" />
                <span>{course.enrolled} Enrolled Students</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-purple-400" />
                <span>{course.duration} Learning Track</span>
              </div>
            </div>

            {/* Instructor Bio Card */}
            <div className="flex items-center gap-4 bg-[#180b45] p-4 rounded-2xl border border-purple-500/20">
              <img
                src={course.instructorAvatar}
                alt={course.instructor}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover border-2 border-purple-400 shadow-md"
              />
              <div>
                <div className="text-xs text-purple-300 font-semibold">Course Instructor</div>
                <h3 className="text-base font-extrabold text-white">{course.instructor}</h3>
                <p className="text-xs text-purple-200/70">{course.instructorTitle}</p>
              </div>
            </div>

            {/* Learning Objectives Checkmarks */}
            <div className="bg-[#150a3c] p-6 rounded-3xl border border-purple-500/20 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-400" />
                <span>What You Will Learn</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.learningObjectives?.map((obj, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-purple-100/90 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Syllabus Modules */}
            <div className="bg-[#150a3c] p-6 rounded-3xl border border-purple-500/20 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                <span>Course Syllabus & Modules</span>
              </h3>
              
              {course.curriculum && course.curriculum.length > 0 ? (
                <div className="space-y-3">
                  {course.curriculum.map((mod, modIdx) => (
                    <div key={modIdx} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <h4 className="text-sm font-bold text-purple-200 mb-2">{mod.moduleTitle}</h4>
                      <div className="space-y-2">
                        {mod.lessons.map((les) => (
                          <div
                            key={les.id}
                            className="flex items-center justify-between text-xs text-purple-300/80 bg-black/20 p-2.5 rounded-xl"
                          >
                            <span className="flex items-center gap-2">
                              <Play className="w-3.5 h-3.5 text-purple-400" />
                              {les.title}
                            </span>
                            <span className="text-[11px] text-purple-400 font-mono">{les.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-purple-300/70">
                  Comprehensive 12-week module plan including live hands-on labs, downloadable project source code, and 1-on-1 mentor code reviews.
                </p>
              )}
            </div>

            {/* Student Testimonials */}
            {course.testimonials && course.testimonials.length > 0 && (
              <div className="bg-[#150a3c] p-6 rounded-3xl border border-purple-500/20 space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                  <span>Student Reviews & Feedback</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {course.testimonials.map((t) => (
                    <div key={t.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-full object-cover"
                        />
                        <div>
                          <div className="text-xs font-bold text-white">{t.name}</div>
                          <div className="text-[10px] text-purple-300">{t.role}</div>
                        </div>
                      </div>
                      <p className="text-xs text-purple-200/80 italic">"{t.content}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Checkout Pricing Card */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-[#180b45] border border-purple-500/30 rounded-3xl p-6 shadow-2xl space-y-6">
              
              {/* Media Preview Box */}
              <div
                onClick={onOpenVideoPreview}
                className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group border border-purple-400/20"
              >
                <img
                  src={course.banner}
                  alt={course.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 text-[#180b45] fill-[#180b45] ml-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] text-white font-bold">
                  Preview Intro Video
                </div>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline justify-between border-b border-purple-500/20 pb-4">
                <div>
                  <div className="text-3xl font-black text-white">${course.price}</div>
                  <div className="text-xs text-purple-300/60 line-through">${course.originalPrice}</div>
                </div>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-extrabold">
                  33% OFF
                </span>
              </div>

              {/* What's Included */}
              <div className="space-y-2.5 text-xs text-purple-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  <span>Lifetime Access & Certificate of Completion</span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-purple-400" />
                  <span>Secure Net Banking & Instant Gateway Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-400" />
                  <span>Private Discord & Peer Community Channel</span>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => onOpenCheckout(course.id)}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-sm shadow-xl shadow-purple-600/30 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Enroll via Net Banking</span>
                <CreditCard className="w-4 h-4" />
              </button>

              <div className="text-center text-[11px] text-purple-300/60">
                30-Day Money Back Guarantee • No Questions Asked
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
