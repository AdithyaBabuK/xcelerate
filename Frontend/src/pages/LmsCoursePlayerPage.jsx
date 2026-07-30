import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Play,
  Pause,
  CheckCircle2,
  BookOpen,
  MessageSquare,
  FileText,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  Volume2,
  Maximize,
  Sparkles,
  Send,
  Code,
  FileDown,
  Eye,
  Video,
  Download,
  Layers,
  Sparkle,
  Clock,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { allCourses } from '../data/extendedMockData';

/**
 * LmsCoursePlayerPage Component
 * Full student learning experience player featuring:
 * - Embedded video lesson player
 * - Module & lesson sidebar navigation
 * - Instructor lesson notes & downloadable resource attachments (PDFs, ZIPs, code)
 * - Timestamp Q&A discussion & mini quizzes
 * - Tutor Preview banner mode
 */
export const LmsCoursePlayerPage = ({ courseId, customCourse, isPreviewMode = false, onBackToLms }) => {
  // Resolve course data (use custom course if tutor is previewing draft edits)
  const course = customCourse || allCourses.find((c) => c.id === courseId) || allCourses[0];

  // Default active module and lesson
  const initialCurriculum = course.curriculum && course.curriculum.length > 0
    ? course.curriculum
    : [
        {
          moduleTitle: 'Module 1: Getting Started',
          lessons: [
            {
              id: 'm1-l1',
              title: '1.1 Course Overview',
              duration: '15 mins',
              type: 'video',
              videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
              notes: 'Welcome! Overview of learning goals, project architecture, and tool setup.',
              resources: [
                { id: 'r1', title: 'Course_Syllabus.pdf', type: 'pdf', size: '1.8 MB', url: '#' }
              ]
            }
          ]
        }
      ];

  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [activeLessonId, setActiveLessonId] = useState(() => {
    return initialCurriculum[0]?.lessons[0]?.id || 'm1-l1';
  });

  // Player controls state
  const [isPlaying, setIsPlaying] = useState(false);
  const [showVideoIframe, setShowVideoIframe] = useState(true);

  // Tabs: 'notes' | 'resources' | 'discussion' | 'quiz'
  const [activeTab, setActiveTab] = useState('notes');

  // Student Scratchpad & Discussion state
  const [studentNotes, setStudentNotes] = useState('Key takeaway: Memory caching speeds up response times significantly...');
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([
    { id: '1', author: 'Alex R.', text: 'Is scaled dot-product preferred over additive attention here?', timestamp: '12:45' },
    { id: '2', author: 'Dr. David (Instructor)', text: 'Yes! Scaled dot-product uses matrix multiplication hardware acceleration.', timestamp: '14:10' }
  ]);
  const [completedLessons, setCompletedLessons] = useState(['m1-l1']);

  // Find active lesson object
  let currentLesson = null;
  initialCurriculum.forEach((mod, modIdx) => {
    mod.lessons.forEach((les) => {
      if (les.id === activeLessonId) {
        currentLesson = les;
      }
    });
  });

  // Fallback to first lesson if not found
  if (!currentLesson) {
    currentLesson = initialCurriculum[0]?.lessons[0] || {
      id: 'fallback',
      title: '1.1 Introduction',
      duration: '15 mins',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      notes: 'Lesson notes and overview.',
      resources: []
    };
  }

  // All lessons flattened for Previous / Next navigation
  const allLessonsFlat = initialCurriculum.flatMap((m) => m.lessons);
  const currentFlatIndex = allLessonsFlat.findIndex((l) => l.id === activeLessonId);

  const handleNextLesson = () => {
    if (currentFlatIndex < allLessonsFlat.length - 1) {
      setActiveLessonId(allLessonsFlat[currentFlatIndex + 1].id);
      setIsPlaying(false);
    }
  };

  const handlePrevLesson = () => {
    if (currentFlatIndex > 0) {
      setActiveLessonId(allLessonsFlat[currentFlatIndex - 1].id);
      setIsPlaying(false);
    }
  };

  const toggleLessonComplete = (id) => {
    if (completedLessons.includes(id)) {
      setCompletedLessons(completedLessons.filter((l) => l !== id));
    } else {
      setCompletedLessons([...completedLessons, id]);
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, { id: Date.now().toString(), author: 'You', text: newComment, timestamp: '10:15' }]);
    setNewComment('');
  };

  return (
    <div className="min-h-screen bg-[#09031c] text-white font-sans flex flex-col">
      
      {/* STUDENT PREVIEW BANNER FOR TUTORS */}
      {isPreviewMode && (
        <div className="bg-gradient-to-r from-amber-500 via-purple-600 to-indigo-600 text-white px-4 py-2 flex items-center justify-between text-xs font-bold shadow-xl border-b border-amber-300/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-200 animate-spin" />
            <span>TUTOR STUDIO STUDENT PREVIEW — Showing live video player, downloadable resources, and curriculum layout.</span>
          </div>
          <button
            onClick={onBackToLms}
            className="px-3 py-1 rounded-full bg-black/40 hover:bg-black/60 text-amber-300 border border-amber-300/40 text-[11px] font-black cursor-pointer transition-all flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Exit Preview & Return to Studio</span>
          </button>
        </div>
      )}

      {/* Top Learning Navigation Header */}
      <header className="bg-[#120738] border-b border-purple-500/20 px-4 py-3 flex items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <button
            onClick={onBackToLms}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-purple-200 hover:text-white transition-colors cursor-pointer shrink-0"
            title="Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold text-amber-300 uppercase tracking-wider bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-400/30">
                {isPreviewMode ? 'Student View Mode' : 'LMS Course Player'}
              </span>
              <span className="text-xs text-purple-300 hidden sm:inline">• {course.category || 'Tech'}</span>
            </div>
            <h1 className="text-sm md:text-base font-black text-white truncate max-w-xl mt-0.5">
              {course.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right hidden md:block">
            <span className="text-xs text-purple-300 font-mono">
              Progress: {Math.round((completedLessons.length / Math.max(1, allLessonsFlat.length)) * 100)}%
            </span>
            <div className="w-28 h-1.5 bg-white/10 rounded-full mt-1 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-amber-400 rounded-full transition-all duration-300"
                style={{ width: `${Math.round((completedLessons.length / Math.max(1, allLessonsFlat.length)) * 100)}%` }}
              />
            </div>
          </div>

          <button
            onClick={onBackToLms}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shrink-0 shadow-md cursor-pointer transition-all"
          >
            {isPreviewMode ? 'Close Preview' : 'Back to Dashboard'}
          </button>
        </div>
      </header>

      {/* Main Learning Workspace Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        
        {/* Left/Center Column: Video Player, Lesson Info, and Tabs */}
        <div className="lg:col-span-8 flex flex-col p-4 md:p-6 space-y-5 overflow-y-auto">
          
          {/* Main 16:9 Video Canvas Viewport */}
          <div className="relative aspect-video bg-gradient-to-br from-[#1d0c5a] via-[#100538] to-[#08021c] rounded-3xl overflow-hidden border border-purple-500/30 shadow-2xl flex flex-col justify-between p-4 md:p-6 group">
            
            {/* Top Video Header Tag */}
            <div className="flex items-center justify-between gap-2 text-xs text-purple-200 z-10">
              <div className="flex items-center gap-2">
                <span className="bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 font-bold text-xs truncate max-w-md flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-amber-300" />
                  <span>{currentLesson.title}</span>
                </span>
                {currentLesson.previewable && (
                  <span className="bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                    Free Preview
                  </span>
                )}
              </div>

              <span className="bg-purple-500/30 text-purple-200 px-2.5 py-1 rounded text-[10px] font-mono font-bold shrink-0">
                1080p • {currentLesson.duration}
              </span>
            </div>

            {/* Embedded Video Player or Animated Fallback Viewport */}
            {currentLesson.videoUrl && showVideoIframe ? (
              <div className="absolute inset-0 z-0 bg-black">
                <iframe
                  src={
                    currentLesson.videoUrl.includes('youtube.com') || currentLesson.videoUrl.includes('youtu.be')
                      ? currentLesson.videoUrl
                      : 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&rel=0'
                  }
                  title={currentLesson.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="text-center space-y-3 my-auto z-10 px-4">
                <div className="w-16 h-16 rounded-2xl bg-purple-600/40 border border-purple-400/50 flex items-center justify-center mx-auto shadow-2xl">
                  <Play className="w-8 h-8 text-amber-300 fill-amber-300 ml-1" />
                </div>
                <h3 className="text-lg md:text-xl font-black text-white">{currentLesson.title}</h3>
                <p className="text-xs text-purple-200/80 max-w-md mx-auto">
                  Click play to stream lesson lecture.
                </p>
                <button
                  onClick={() => setShowVideoIframe(true)}
                  className="px-5 py-2.5 rounded-2xl bg-amber-400 text-[#120738] font-black text-xs shadow-xl cursor-pointer"
                >
                  Start Streaming Video
                </button>
              </div>
            )}

            {/* Bottom Floating Control Bar overlay */}
            <div className="bg-black/80 backdrop-blur-md rounded-2xl p-3 flex items-center justify-between text-xs text-purple-200 z-10 gap-2 border border-white/10 opacity-90 group-hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white cursor-pointer shrink-0 transition-all"
                  title="Play / Pause"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                </button>
                <span className="font-mono text-xs text-white">08:15 / {currentLesson.duration}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrevLesson}
                  disabled={currentFlatIndex === 0}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-purple-200 disabled:opacity-30 cursor-pointer flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                <button
                  onClick={handleNextLesson}
                  disabled={currentFlatIndex === allLessonsFlat.length - 1}
                  className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#120738] font-black text-xs disabled:opacity-30 cursor-pointer flex items-center gap-1"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Active Lesson Header & Quick Stats */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#150a3c] border border-purple-500/20 rounded-2xl p-4 shadow-xl">
            <div>
              <span className="text-[10px] font-black text-purple-300 uppercase tracking-wider">Active Video Lesson</span>
              <h2 className="text-lg font-black text-white mt-0.5">{currentLesson.title}</h2>
            </div>

            <button
              onClick={() => toggleLessonComplete(currentLesson.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 border shadow-lg ${
                completedLessons.includes(currentLesson.id)
                  ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 border-purple-400/30 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{completedLessons.includes(currentLesson.id) ? 'Lesson Completed ✓' : 'Mark Lesson Complete'}</span>
            </button>
          </div>

          {/* Downloadable Resources Banner Bar */}
          {currentLesson.resources && currentLesson.resources.length > 0 && (
            <div className="bg-gradient-to-r from-indigo-950/80 to-purple-950/80 border border-purple-400/30 rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileDown className="w-4 h-4 text-amber-300" />
                  <h4 className="text-xs font-black text-white">
                    Lesson Downloadable Assets & Resources ({currentLesson.resources.length})
                  </h4>
                </div>
                <span className="text-[10px] text-purple-300">Attached by Tutor</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentLesson.resources.map((res, rIdx) => (
                  <div
                    key={res.id || rIdx}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-black/40 border border-purple-400/20 text-xs hover:border-amber-400/40 transition-all group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-amber-400/20 border border-amber-400/30 flex items-center justify-center text-amber-300 font-mono font-bold text-[10px] shrink-0">
                        {res.type ? res.type.toUpperCase() : 'FILE'}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-white text-xs truncate">{res.title}</p>
                        <p className="text-[10px] text-purple-300">{res.size || '2.0 MB'}</p>
                      </div>
                    </div>

                    <a
                      href={res.url || '#'}
                      onClick={(e) => {
                        e.preventDefault();
                        alert(`Downloading ${res.title}...`);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-purple-600/30 group-hover:bg-amber-400 group-hover:text-[#120738] text-purple-200 text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Get</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Workspace Tabs (Lesson Notes / Downloadable Files / Q&A / Quiz) */}
          <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-5 shadow-xl space-y-4">
            
            {/* Tab Navigation */}
            <div className="flex items-center gap-2 border-b border-purple-500/20 pb-3 overflow-x-auto">
              <button
                onClick={() => setActiveTab('notes')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                  activeTab === 'notes' ? 'bg-purple-600 text-white shadow-md' : 'text-purple-300 hover:bg-white/5'
                }`}
              >
                <FileText className="w-4 h-4 text-amber-300" />
                <span>Instructor Notes & Outline</span>
              </button>

              <button
                onClick={() => setActiveTab('resources')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                  activeTab === 'resources' ? 'bg-purple-600 text-white shadow-md' : 'text-purple-300 hover:bg-white/5'
                }`}
              >
                <FileDown className="w-4 h-4 text-indigo-300" />
                <span>All Attachments ({currentLesson.resources ? currentLesson.resources.length : 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('discussion')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                  activeTab === 'discussion' ? 'bg-purple-600 text-white shadow-md' : 'text-purple-300 hover:bg-white/5'
                }`}
              >
                <MessageSquare className="w-4 h-4 text-purple-300" />
                <span>Timestamp Q&A ({comments.length})</span>
              </button>
            </div>

            {/* Tab 1: Lesson Notes */}
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-black/30 border border-purple-500/20 space-y-2">
                  <div className="flex items-center justify-between text-xs text-amber-300 font-bold">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      Tutor Lesson Breakdown
                    </span>
                    <span className="text-[10px] text-purple-300 font-mono">Module {activeModuleIndex + 1}</span>
                  </div>
                  <p className="text-xs text-purple-100 leading-relaxed font-sans whitespace-pre-line">
                    {currentLesson.notes || 'No notes provided for this lesson yet.'}
                  </p>
                </div>

                {/* Personal Student Notebook */}
                <div className="space-y-2 pt-2 border-t border-purple-500/20">
                  <div className="flex items-center justify-between text-xs text-purple-300 font-bold">
                    <span>Your Personal Learning Scratchpad</span>
                    <span className="text-[10px] text-emerald-400">Auto-saved</span>
                  </div>
                  <textarea
                    rows={3}
                    value={studentNotes}
                    onChange={(e) => setStudentNotes(e.target.value)}
                    placeholder="Write key code snippets, architecture thoughts, or questions..."
                    className="w-full bg-[#0d0628] border border-purple-500/30 rounded-2xl p-3 text-xs text-white placeholder-purple-400/40 focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>
              </div>
            )}

            {/* Tab 2: Downloadable Attachments */}
            {activeTab === 'resources' && (
              <div className="space-y-3">
                {(!currentLesson.resources || currentLesson.resources.length === 0) ? (
                  <div className="p-6 text-center border border-dashed border-purple-500/30 rounded-2xl bg-white/5 space-y-2">
                    <FileDown className="w-8 h-8 text-purple-400 mx-auto" />
                    <p className="text-xs text-purple-200">No additional files attached to this lesson.</p>
                  </div>
                ) : (
                  currentLesson.resources.map((res, idx) => (
                    <div
                      key={res.id || idx}
                      className="p-3.5 rounded-2xl bg-[#0d0628] border border-purple-400/20 flex items-center justify-between gap-3 hover:border-amber-400/40 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-amber-300 font-mono font-bold text-xs">
                          {res.type ? res.type.toUpperCase() : 'FILE'}
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-white">{res.title}</h5>
                          <p className="text-[10px] text-purple-300">Size: {res.size || '2.5 MB'} • Ready to Download</p>
                        </div>
                      </div>

                      <button
                        onClick={() => alert(`Downloading ${res.title}...`)}
                        className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#120738] font-black text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Tab 3: Q&A Discussion */}
            {activeTab === 'discussion' && (
              <div className="space-y-4">
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {comments.map((c) => (
                    <div key={c.id} className="bg-black/30 p-3 rounded-2xl text-xs space-y-1 border border-purple-500/20">
                      <div className="flex items-center justify-between text-purple-300">
                        <span className="font-bold text-white">{c.author}</span>
                        <span className="text-[10px] font-mono text-purple-400">@ {c.timestamp}</span>
                      </div>
                      <p className="text-purple-200 leading-relaxed">{c.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddComment} className="flex gap-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Ask a question about this video..."
                    className="flex-1 bg-[#0d0628] border border-purple-500/30 rounded-xl px-4 py-2.5 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Post</span>
                  </button>
                </form>
              </div>
            )}

          </div>

        </div>

        {/* Right Sidebar: Module & Lesson Syllabus Outline */}
        <aside className="lg:col-span-4 bg-[#120738] border-l border-purple-500/20 p-5 space-y-5 overflow-y-auto">
          <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
            <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span>Curriculum Syllabus</span>
            </h3>
            <span className="text-[11px] font-mono text-purple-300">
              {completedLessons.length} / {allLessonsFlat.length} Completed
            </span>
          </div>

          {/* Modules Accordion */}
          <div className="space-y-4">
            {initialCurriculum.map((mod, modIdx) => (
              <div
                key={modIdx}
                className={`border rounded-2xl p-4 space-y-3 transition-all ${
                  activeModuleIndex === modIdx
                    ? 'bg-[#1a0e48] border-purple-400/50 shadow-xl'
                    : 'bg-[#150a3c] border-purple-500/20 hover:border-purple-500/40'
                }`}
              >
                <div
                  onClick={() => setActiveModuleIndex(modIdx)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-purple-400" />
                    <h4 className="text-xs font-black text-white">{mod.moduleTitle}</h4>
                  </div>
                  <span className="text-[10px] text-purple-300 font-bold">
                    {mod.lessons ? mod.lessons.length : 0} Videos
                  </span>
                </div>

                <div className="space-y-1.5 pt-1">
                  {mod.lessons && mod.lessons.map((les) => {
                    const isDone = completedLessons.includes(les.id);
                    const isCurrent = activeLessonId === les.id;

                    return (
                      <div
                        key={les.id}
                        onClick={() => {
                          setActiveModuleIndex(modIdx);
                          setActiveLessonId(les.id);
                        }}
                        className={`p-3 rounded-xl text-xs flex items-center justify-between cursor-pointer transition-all border ${
                          isCurrent
                            ? 'bg-purple-600 text-white font-black border-purple-300 shadow-md'
                            : 'bg-black/30 border-purple-500/10 text-purple-200 hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleLessonComplete(les.id);
                            }}
                            className="shrink-0"
                          >
                            <CheckCircle2
                              className={`w-4 h-4 ${
                                isDone ? 'text-emerald-400 fill-emerald-400/20' : 'text-purple-400/40'
                              }`}
                            />
                          </button>

                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold">{les.title}</p>
                            {les.resources && les.resources.length > 0 && (
                              <span className="text-[9px] text-amber-300 font-mono flex items-center gap-1">
                                <FileDown className="w-2.5 h-2.5" />
                                {les.resources.length} resource{les.resources.length > 1 ? 's' : ''}
                              </span>
                            )}
                          </div>
                        </div>

                        <span className="text-[10px] font-mono opacity-80 shrink-0 ml-2">
                          {les.duration}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Next/Prev Action Button */}
          <div className="pt-2 border-t border-purple-500/20 space-y-2">
            <button
              onClick={handleNextLesson}
              disabled={currentFlatIndex === allLessonsFlat.length - 1}
              className="w-full py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#120738] font-black text-xs shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-40"
            >
              <span>Continue to Next Lesson</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </aside>

      </div>
    </div>
  );
};
