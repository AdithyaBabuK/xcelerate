import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Star, Clock, Users, ArrowRight, Sparkles, BookOpen, Bookmark, Heart, CheckCircle2 } from 'lucide-react';
import { allCourses as fallbackCourses } from '../data/extendedMockData';
import { api } from '../api/client';

export const CoursesPage = ({
  onSelectCourse,
  onDirectCheckout,
  savedCourseIds = [],
  onToggleBookmark,
  isLoggedIn = false
}) => {
  const [courses, setCourses] = useState(fallbackCourses);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [bookmarkToast, setBookmarkToast] = useState(null);
  const coursesPerPage = 6;

  useEffect(() => {
    async function loadCourses() {
      const data = await api.getCourses();
      if (data && data.length > 0) {
        setCourses(data);
      }
    }
    loadCourses();
  }, []);

  const categories = [
    'All',
    ...(isLoggedIn ? ['Saved Wishlist'] : []),
    'Artificial Intelligence',
    'Web Development',
    'UI/UX Design',
    'DevOps & Cloud',
    'Data Science',
    'Cybersecurity'
  ];

  // Filtering Logic
  const filtered = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (course.description && course.description.toLowerCase().includes(searchQuery.toLowerCase()));

    if (selectedCategory === 'Saved Wishlist') {
      return matchesSearch && savedCourseIds.includes(course.id);
    }

    const matchesCategory =
      selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });


  // Pagination Logic
  const totalPages = Math.ceil(filtered.length / coursesPerPage) || 1;
  const startIndex = (currentPage - 1) * coursesPerPage;
  const currentCourses = filtered.slice(startIndex, startIndex + coursesPerPage);

  const handleBookmarkClick = (course, e) => {
    if (e) e.stopPropagation();
    const isCurrentlySaved = savedCourseIds.includes(course.id);
    if (onToggleBookmark) {
      onToggleBookmark(course.id);
    }
    setBookmarkToast({
      message: isCurrentlySaved
        ? `Removed "${course.title.slice(0, 24)}..." from Wishlist`
        : `Added "${course.title.slice(0, 24)}..." to Library Wishlist!`,
      isSaved: !isCurrentlySaved
    });
    setTimeout(() => setBookmarkToast(null), 2500);
  };

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-10 px-4 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Wishlist Toast Notification */}
        <AnimatePresence>
          {bookmarkToast && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-6 z-50 bg-[#1e0a52] border border-purple-400/40 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-md"
            >
              <Bookmark className={`w-5 h-5 ${bookmarkToast.isSaved ? 'text-amber-400 fill-amber-400' : 'text-purple-300'}`} />
              <span className="text-xs font-bold">{bookmarkToast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Page Banner Header */}
        <div className="bg-gradient-to-r from-[#1e0c5e] via-[#2d1288] to-[#160847] rounded-3xl p-8 md:p-12 border border-purple-500/20 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>World-Class Curriculum</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-200 to-amber-300">Courses Catalog</span>
            </h1>
            <p className="mt-3 text-purple-200/80 text-sm md:text-base leading-relaxed">
              {isLoggedIn
                ? 'Accelerate your tech career with project-based learning. Bookmark your favorite tracks into your Library Wishlist to save them for later!'
                : 'Accelerate your tech career with project-based learning. Discover top industry-led certification tracks.'}
            </p>
          </div>

          {isLoggedIn && (
            <div className="bg-white/5 border border-purple-400/20 p-4 rounded-2xl text-center shrink-0">
              <div className="text-xs text-purple-300 font-bold mb-1">Your Library Wishlist</div>
              <div className="text-2xl font-black text-amber-300 font-mono">
                {savedCourseIds.length} Courses Saved
              </div>
            </div>
          )}
        </div>

        {/* Filter Controls & Search Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#150a3c] p-4 rounded-2xl border border-purple-500/20 shadow-xl">
          
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isWishlistTab = cat === 'Saved Wishlist';
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                    selectedCategory === cat
                      ? isWishlistTab
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/30'
                        : 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                      : 'bg-white/5 text-purple-200/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {isWishlistTab && <Bookmark className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />}
                  <span>{cat}</span>
                  {isWishlistTab && (
                    <span className="bg-amber-400/30 text-amber-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
                      {savedCourseIds.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Input Box */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-300" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search courses..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-purple-300/50 outline-none focus:border-purple-400 transition-colors"
            />
          </div>

        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentCourses.length > 0 ? (
            currentCourses.map((course) => {
              const isSaved = savedCourseIds.includes(course.id);

              return (
                <motion.div
                  key={course.id}
                  whileHover={{ y: -6 }}
                  className="bg-[#180b45] border border-purple-500/20 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group hover:border-purple-400/40 transition-all"
                >
                  <div>
                    {/* Course Banner */}
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={course.banner}
                        alt={course.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#180b45] via-transparent to-transparent" />
                      
                      <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-extrabold text-purple-200 border border-white/10">
                        {course.category}
                      </span>

                      {/* Bookmark / Wishlist Top Overlay Button */}
                      {isLoggedIn && (
                        <button
                          onClick={(e) => handleBookmarkClick(course, e)}
                          title={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
                          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
                            isSaved
                              ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-400/30'
                              : 'bg-black/60 text-white border-white/20 hover:bg-black/80 hover:scale-110'
                          }`}
                        >
                          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-slate-950' : ''}`} />
                        </button>
                      )}

                      <span className="absolute bottom-3 right-3 bg-purple-600/90 text-white font-extrabold px-3 py-1 rounded-lg text-xs shadow-md">
                        ${course.price}
                      </span>
                    </div>

                    {/* Course Info */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between text-xs text-purple-300/80">
                        <span className="flex items-center gap-1 font-bold text-amber-300">
                          <Star className="w-3.5 h-3.5 fill-amber-300" />
                          {course.rating} ({course.reviewsCount || 120})
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-purple-400" />
                          {course.duration}
                        </span>
                      </div>

                      <h3
                        onClick={() => onSelectCourse(course.id)}
                        className="text-lg font-black text-white hover:text-purple-300 transition-colors cursor-pointer line-clamp-2"
                      >
                        {course.title}
                      </h3>

                      <p className="text-xs text-purple-200/70 leading-relaxed line-clamp-2">
                        {course.description}
                      </p>

                      {/* Instructor Info */}
                      <div className="flex items-center gap-2.5 pt-2 border-t border-purple-500/15">
                        <img
                          src={course.instructorAvatar}
                          alt={course.instructor}
                          referrerPolicy="no-referrer"
                          className="w-7 h-7 rounded-full object-cover border border-purple-400/30"
                        />
                        <span className="text-xs text-purple-200 font-semibold">
                          {course.instructor}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="p-5 pt-0 flex items-center gap-2">
                    <button
                      onClick={() => onSelectCourse(course.id)}
                      className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs border border-white/10 transition-colors cursor-pointer"
                    >
                      View Details
                    </button>

                    {isLoggedIn && (
                      <button
                        onClick={(e) => handleBookmarkClick(course, e)}
                        title={isSaved ? 'Saved in Wishlist' : 'Bookmark Course'}
                        className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-amber-400/20 border-amber-400/40 text-amber-300'
                            : 'bg-white/5 border-white/10 text-purple-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-300' : ''}`} />
                      </button>
                    )}

                    <button
                      onClick={() => onDirectCheckout(course.id)}
                      className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <span>Enroll</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="col-span-full py-16 text-center text-purple-300/70 bg-[#150a3c] rounded-3xl border border-purple-500/20 p-8">
              {selectedCategory === 'Saved Wishlist' ? (
                <div className="space-y-3 max-w-md mx-auto">
                  <Bookmark className="w-10 h-10 text-amber-400 mx-auto opacity-50" />
                  <h3 className="text-lg font-bold text-white">Your Wishlist is Empty</h3>
                  <p className="text-xs text-purple-200/70">
                    Click the bookmark icon on any course card to save it into your wishlist for quick access later!
                  </p>
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Browse All Courses
                  </button>
                </div>
              ) : (
                <span>No courses matching your current search or category filter.</span>
              )}
            </div>
          )}
        </div>

        {/* Pagination Bar */}
        <div className="flex items-center justify-center gap-2 pt-6">
          {Array.from({ length: totalPages }).map((_, index) => {
            const pageNum = index + 1;
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-10 h-10 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  currentPage === pageNum
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/40 scale-110'
                    : 'bg-white/5 text-purple-200/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
