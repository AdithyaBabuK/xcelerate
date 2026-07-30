import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  Edit2,
  Video,
  FileText,
  FileDown,
  Sparkles,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Eye,
  HelpCircle,
  Play,
  Upload,
  Clock,
  ExternalLink,
  Layers,
  BookOpen,
  DollarSign,
  Tag,
  AlertCircle,
  X,
  FileCode,
  ListPlus
} from 'lucide-react';

/**
 * TutorCourseEditPage Component
 * Full curriculum studio for tutors to specifically edit video lessons, notes,
 * downloadable resource files, quizzes, and course settings.
 */
export const TutorCourseEditPage = ({ course, onSave, onBack, onPreview }) => {
  // Local state for full course object
  const [courseData, setCourseData] = useState(() => {
    // Clone course or provide complete default curriculum structure
    const clone = JSON.parse(JSON.stringify(course || {}));
    return {
      id: clone.id || `course-${Date.now()}`,
      title: clone.title || 'Untitled Masterclass',
      category: clone.category || 'Artificial Intelligence',
      level: clone.level || 'Intermediate',
      price: clone.price || 199,
      description: clone.description || 'Comprehensive learning track with video lessons, notes, and downloadable assets.',
      banner: clone.banner || 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=800',
      learningObjectives: clone.learningObjectives || [
        'Master core concepts and real-world architectures',
        'Build production-ready projects with hands-on source code',
        'Pass industry-recognized certification benchmarks'
      ],
      curriculum: (clone.curriculum && clone.curriculum.length > 0)
        ? clone.curriculum
        : [
            {
              moduleTitle: 'Module 1: Introduction & Environment Setup',
              lessons: [
                {
                  id: 'm1-l1',
                  title: '1.1 Course Overview & Key Architecture',
                  duration: '15 mins',
                  type: 'video',
                  videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                  previewable: true,
                  notes: 'Welcome to the course! In this lesson, we break down the high-level system architecture and setup dependencies.',
                  resources: [
                    { id: 'r1', title: 'Course_Syllabus_CheatSheet.pdf', type: 'pdf', size: '1.8 MB', url: '#' },
                    { id: 'r2', title: 'Project_Starter_Code.zip', type: 'zip', size: '12.4 MB', url: '#' }
                  ]
                }
              ]
            }
          ]
    };
  });

  // Active Tab
  const [activeTab, setActiveTab] = useState('curriculum'); // 'curriculum' | 'details' | 'resources'
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [selectedLesson, setSelectedLesson] = useState(null); // Lesson object being edited in modal or inspector

  // Toast / Save State
  const [savedNotification, setSavedNotification] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  // New Module Modal / Input State
  const [newModuleTitle, setNewModuleTitle] = useState('');
  const [showAddModuleInput, setShowAddModuleInput] = useState(false);

  // Edit Lesson Modal State
  const [editingLessonInfo, setEditingLessonInfo] = useState(null); // { moduleIdx, lessonIdx, lessonData }

  // Save handler
  const handleSaveChanges = () => {
    if (onSave) {
      onSave(courseData);
    }
    setSavedNotification(true);
    setTimeout(() => {
      setSavedNotification(false);
    }, 3000);
  };

  // Add Module
  const handleAddModule = () => {
    if (!newModuleTitle.trim()) return;
    const updatedCurriculum = [
      ...courseData.curriculum,
      {
        moduleTitle: newModuleTitle,
        lessons: []
      }
    ];
    setCourseData({ ...courseData, curriculum: updatedCurriculum });
    setNewModuleTitle('');
    setShowAddModuleInput(false);
    setActiveModuleIndex(updatedCurriculum.length - 1);
  };

  // Delete Module
  const handleDeleteModule = (modIdx) => {
    const updatedCurriculum = courseData.curriculum.filter((_, idx) => idx !== modIdx);
    setCourseData({ ...courseData, curriculum: updatedCurriculum });
    if (activeModuleIndex >= updatedCurriculum.length) {
      setActiveModuleIndex(Math.max(0, updatedCurriculum.length - 1));
    }
  };

  // Add Lesson to Module
  const handleAddLesson = (modIdx) => {
    const newLesson = {
      id: `lesson-${Date.now()}`,
      title: `Lesson ${courseData.curriculum[modIdx].lessons.length + 1}: New Topic`,
      duration: '15 mins',
      type: 'video',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      previewable: false,
      notes: 'Add key concepts, code snippets, or lesson transcript here...',
      resources: [
        { id: `res-${Date.now()}`, title: 'Lesson_Guide.pdf', type: 'pdf', size: '2.0 MB', url: '#' }
      ]
    };

    const updatedCurriculum = [...courseData.curriculum];
    updatedCurriculum[modIdx].lessons.push(newLesson);
    setCourseData({ ...courseData, curriculum: updatedCurriculum });

    // Open editor modal for new lesson
    setEditingLessonInfo({
      moduleIdx: modIdx,
      lessonIdx: updatedCurriculum[modIdx].lessons.length - 1,
      lessonData: { ...newLesson }
    });
  };

  // Save edited lesson back into courseData
  const handleSaveLessonModal = () => {
    if (!editingLessonInfo) return;
    const { moduleIdx, lessonIdx, lessonData } = editingLessonInfo;
    const updatedCurriculum = [...courseData.curriculum];
    updatedCurriculum[moduleIdx].lessons[lessonIdx] = lessonData;
    setCourseData({ ...courseData, curriculum: updatedCurriculum });
    setEditingLessonInfo(null);
  };

  // Delete Lesson
  const handleDeleteLesson = (modIdx, lessonIdx) => {
    const updatedCurriculum = [...courseData.curriculum];
    updatedCurriculum[modIdx].lessons = updatedCurriculum[modIdx].lessons.filter((_, idx) => idx !== lessonIdx);
    setCourseData({ ...courseData, curriculum: updatedCurriculum });
  };

  // AI Assistant: Auto generate curriculum outline
  const handleAiGenerateCurriculum = () => {
    setIsAiGenerating(true);
    setTimeout(() => {
      const aiCurriculum = [
        {
          moduleTitle: 'Module 1: Foundational Theory & Architecture',
          lessons: [
            {
              id: 'ai-m1-l1',
              title: '1.1 System Paradigm & Core Building Blocks',
              duration: '18 mins',
              type: 'video',
              videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
              previewable: true,
              notes: 'AI Generated Note: Understanding foundational mechanisms, memory management, and asynchronous event loops.',
              resources: [
                { id: 'aires-1', title: 'Architecture_Diagram_V1.pdf', type: 'pdf', size: '3.1 MB', url: '#' },
                { id: 'aires-2', title: 'Starter_Environment.zip', type: 'zip', size: '14.2 MB', url: '#' }
              ]
            },
            {
              id: 'ai-m1-l2',
              title: '1.2 Hands-On Setup & API Integration',
              duration: '25 mins',
              type: 'video',
              videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
              previewable: false,
              notes: 'Step-by-step guide on configuring environment keys, setting up Docker containers, and executing the initial setup scripts.',
              resources: [
                { id: 'aires-3', title: 'env.example.txt', type: 'code', size: '12 KB', url: '#' }
              ]
            }
          ]
        },
        {
          moduleTitle: 'Module 2: Advanced Implementation & Performance',
          lessons: [
            {
              id: 'ai-m2-l1',
              title: '2.1 Scaling Data Pipelines & Caching',
              duration: '32 mins',
              type: 'video',
              videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
              previewable: false,
              notes: 'Caching strategies using Redis and memory indexing to reduce response latency under heavy traffic load.',
              resources: [
                { id: 'aires-4', title: 'Redis_Benchmarking_Notes.pdf', type: 'pdf', size: '1.5 MB', url: '#' }
              ]
            }
          ]
        }
      ];

      setCourseData({
        ...courseData,
        curriculum: [...courseData.curriculum, ...aiCurriculum]
      });
      setIsAiGenerating(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-8 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Saved Success Notification */}
        <AnimatePresence>
          {savedNotification && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-6 z-50 px-5 py-3 rounded-2xl bg-emerald-500/90 text-white font-bold text-xs shadow-2xl flex items-center gap-2 border border-emerald-300/40 backdrop-blur-md"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-200" />
              <span>Curriculum and course updates saved successfully!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Header Navigation Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-purple-200 hover:text-white transition-all cursor-pointer border border-purple-400/20"
              title="Back to Course List"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  Tutor Studio Mode
                </span>
                <span className="text-xs text-purple-300">ID: {courseData.id}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-white mt-0.5">{courseData.title}</h1>
            </div>
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            {onPreview && (
              <button
                onClick={() => onPreview(courseData)}
                className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs transition-all cursor-pointer flex items-center gap-2 border border-white/10"
              >
                <Eye className="w-4 h-4 text-purple-300" />
                <span>Preview as Student</span>
              </button>
            )}

            <button
              onClick={handleSaveChanges}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs shadow-xl transition-all cursor-pointer flex items-center gap-2 border border-purple-400/30"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>

        {/* Tab Selection Navigation */}
        <div className="flex items-center gap-2 bg-[#150a3c] border border-purple-500/20 rounded-2xl p-1.5 max-w-md">
          <button
            onClick={() => setActiveTab('curriculum')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'curriculum'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-purple-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Curriculum & Lessons</span>
          </button>

          <button
            onClick={() => setActiveTab('details')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'details'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-purple-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Course Details & Price</span>
          </button>
        </div>

        {/* TAB 1: CURRICULUM & LESSONS EDITOR */}
        {activeTab === 'curriculum' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column: Modules List Sidebar */}
            <div className="lg:col-span-4 bg-[#150a3c] border border-purple-500/20 rounded-3xl p-5 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-purple-500/20">
                <div>
                  <h3 className="text-sm font-black text-white">Course Modules</h3>
                  <p className="text-[11px] text-purple-300">
                    {courseData.curriculum.length} Modules ({courseData.curriculum.reduce((acc, m) => acc + m.lessons.length, 0)} Lessons)
                  </p>
                </div>

                <button
                  onClick={handleAiGenerateCurriculum}
                  disabled={isAiGenerating}
                  className="px-3 py-1.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-400/40 text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5"
                  title="Auto-generate curriculum outline with AI"
                >
                  <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
                  <span>{isAiGenerating ? 'AI Generating...' : 'AI Outline'}</span>
                </button>
              </div>

              {/* Module Items List */}
              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                {courseData.curriculum.map((module, modIdx) => (
                  <div
                    key={modIdx}
                    onClick={() => setActiveModuleIndex(modIdx)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      activeModuleIndex === modIdx
                        ? 'bg-purple-600/30 border-purple-400 text-white shadow-lg'
                        : 'bg-white/5 border-purple-500/10 text-purple-200 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Layers className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">{module.moduleTitle}</h4>
                        <span className="text-[10px] text-purple-300">{module.lessons.length} Lessons</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteModule(modIdx);
                      }}
                      className="p-1.5 rounded-lg text-purple-400 hover:text-red-300 hover:bg-red-500/20 transition-all cursor-pointer shrink-0"
                      title="Delete Module"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Module Trigger & Form */}
              {showAddModuleInput ? (
                <div className="p-3 bg-purple-900/30 border border-purple-400/40 rounded-2xl space-y-2">
                  <input
                    type="text"
                    placeholder="e.g. Module 3: Microservices & Deployment"
                    value={newModuleTitle}
                    onChange={(e) => setNewModuleTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0d0628] border border-purple-400/30 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-amber-400"
                  />
                  <div className="flex items-center gap-2 justify-end">
                    <button
                      onClick={() => setShowAddModuleInput(false)}
                      className="px-3 py-1 rounded-lg text-xs font-bold text-purple-300 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAddModule}
                      className="px-3 py-1 rounded-lg bg-amber-400 text-[#120738] text-xs font-black"
                    >
                      Add Module
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAddModuleInput(true)}
                  className="w-full py-2.5 rounded-2xl border border-dashed border-purple-400/40 hover:border-purple-400 text-purple-200 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer bg-white/5 hover:bg-white/10"
                >
                  <Plus className="w-4 h-4 text-amber-400" />
                  <span>Add New Module</span>
                </button>
              )}
            </div>

            {/* Right Column: Lessons inside Active Module */}
            <div className="lg:col-span-8 bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 space-y-6 shadow-2xl">
              {courseData.curriculum[activeModuleIndex] ? (
                <>
                  {/* Active Module Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-purple-500/20">
                    <div>
                      <span className="text-[10px] font-black uppercase text-amber-300 tracking-wider">
                        Module {activeModuleIndex + 1}
                      </span>
                      <input
                        type="text"
                        value={courseData.curriculum[activeModuleIndex].moduleTitle}
                        onChange={(e) => {
                          const updated = [...courseData.curriculum];
                          updated[activeModuleIndex].moduleTitle = e.target.value;
                          setCourseData({ ...courseData, curriculum: updated });
                        }}
                        className="text-lg font-black text-white bg-transparent border-b border-transparent hover:border-purple-400/50 focus:border-amber-400 focus:outline-none px-1 py-0.5 w-full max-w-md transition-all"
                      />
                    </div>

                    <button
                      onClick={() => handleAddLesson(activeModuleIndex)}
                      className="px-4 py-2 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#120738] font-black text-xs transition-all cursor-pointer flex items-center gap-2 shadow-lg shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Video Lesson</span>
                    </button>
                  </div>

                  {/* Lessons List inside Active Module */}
                  <div className="space-y-4">
                    {courseData.curriculum[activeModuleIndex].lessons.length === 0 ? (
                      <div className="p-8 text-center border border-dashed border-purple-500/30 rounded-3xl bg-white/5 space-y-3">
                        <Video className="w-8 h-8 text-purple-400 mx-auto" />
                        <p className="text-xs text-purple-200">No lessons added to this module yet.</p>
                        <button
                          onClick={() => handleAddLesson(activeModuleIndex)}
                          className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs"
                        >
                          + Create First Lesson
                        </button>
                      </div>
                    ) : (
                      courseData.curriculum[activeModuleIndex].lessons.map((lesson, lessonIdx) => (
                        <div
                          key={lesson.id || lessonIdx}
                          className="bg-[#1e0e52] border border-purple-500/30 rounded-2xl p-4 shadow-xl space-y-3 hover:border-purple-400/50 transition-all"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-300 shrink-0">
                                <Video className="w-4 h-4 text-purple-300" />
                              </div>

                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <h5 className="text-sm font-bold text-white truncate">{lesson.title}</h5>
                                  {lesson.previewable && (
                                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[9px] font-black uppercase">
                                      Free Preview
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-3 text-[11px] text-purple-300 mt-0.5">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-amber-300" />
                                    {lesson.duration}
                                  </span>
                                  <span>•</span>
                                  <span className="flex items-center gap-1">
                                    <FileText className="w-3 h-3 text-purple-300" />
                                    {lesson.notes ? 'Notes Included' : 'No Notes'}
                                  </span>
                                  <span>•</span>
                                  <span className="flex items-center gap-1">
                                    <FileDown className="w-3 h-3 text-indigo-300" />
                                    {lesson.resources ? lesson.resources.length : 0} Downloadable Resources
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                onClick={() =>
                                  setEditingLessonInfo({
                                    moduleIdx: activeModuleIndex,
                                    lessonIdx,
                                    lessonData: { ...lesson }
                                  })
                                }
                                className="px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 hover:text-white font-bold text-xs border border-purple-400/30 transition-all cursor-pointer flex items-center gap-1.5"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                                <span>Edit Content</span>
                              </button>

                              <button
                                onClick={() => handleDeleteLesson(activeModuleIndex, lessonIdx)}
                                className="p-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 transition-all cursor-pointer"
                                title="Delete Lesson"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Quick Preview of Resources attached to lesson */}
                          {lesson.resources && lesson.resources.length > 0 && (
                            <div className="pt-2 border-t border-purple-500/20 flex flex-wrap gap-2">
                              {lesson.resources.map((res, rIdx) => (
                                <div
                                  key={rIdx}
                                  className="px-2.5 py-1 rounded-lg bg-black/30 border border-purple-400/20 text-[10px] font-bold text-purple-200 flex items-center gap-1.5"
                                >
                                  <FileDown className="w-3 h-3 text-amber-300" />
                                  <span>{res.title}</span>
                                  <span className="text-purple-400 text-[9px]">({res.size})</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </>
              ) : (
                <div className="p-8 text-center text-purple-300">
                  Select a module from the left to edit its lessons.
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: COURSE DETAILS & PRICE */}
        {activeTab === 'details' && (
          <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-6">
            <div className="border-b border-purple-500/20 pb-4">
              <h3 className="text-lg font-black text-white">Course Profile & Pricing</h3>
              <p className="text-xs text-purple-300 mt-0.5">
                Configure student facing course info, target skill levels, and pricing tier.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Course Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-purple-200">Course Title</label>
                <input
                  type="text"
                  value={courseData.title}
                  onChange={(e) => setCourseData({ ...courseData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#0d0628] border border-purple-500/30 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-purple-200">Category</label>
                <select
                  value={courseData.category}
                  onChange={(e) => setCourseData({ ...courseData, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#0d0628] border border-purple-500/30 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Web Development">Web Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="DevOps & Cloud">DevOps & Cloud</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                </select>
              </div>

              {/* Price */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-purple-200">Course Price ($ USD)</label>
                <div className="relative">
                  <DollarSign className="w-4 h-4 text-purple-400 absolute left-3.5 top-3.5" />
                  <input
                    type="number"
                    value={courseData.price}
                    onChange={(e) => setCourseData({ ...courseData, price: parseInt(e.target.value) || 0 })}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#0d0628] border border-purple-500/30 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Skill Level */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-purple-200">Difficulty Level</label>
                <select
                  value={courseData.level}
                  onChange={(e) => setCourseData({ ...courseData, level: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#0d0628] border border-purple-500/30 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              {/* Banner Image URL */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-purple-200">Course Banner Image URL</label>
                <input
                  type="text"
                  value={courseData.banner}
                  onChange={(e) => setCourseData({ ...courseData, banner: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#0d0628] border border-purple-500/30 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-purple-200">Course Description</label>
                <textarea
                  rows={4}
                  value={courseData.description}
                  onChange={(e) => setCourseData({ ...courseData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#0d0628] border border-purple-500/30 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          </div>
        )}

      </div>

      {/* EDIT LESSON CONTENT MODAL */}
      <AnimatePresence>
        {editingLessonInfo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#150a3c] border border-purple-400/40 rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl space-y-6 my-8"
            >
              <div className="flex items-center justify-between pb-4 border-b border-purple-500/20">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                    <Video className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white">Lesson Content Studio</h3>
                    <p className="text-[11px] text-purple-300">Video link, notes & downloadable resources</p>
                  </div>
                </div>

                <button
                  onClick={() => setEditingLessonInfo(null)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-purple-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Lesson Title */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-purple-200">Lesson Title</label>
                  <input
                    type="text"
                    value={editingLessonInfo.lessonData.title}
                    onChange={(e) =>
                      setEditingLessonInfo({
                        ...editingLessonInfo,
                        lessonData: { ...editingLessonInfo.lessonData, title: e.target.value }
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0d0628] border border-purple-400/30 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Duration & Preview Toggle */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Video Duration (e.g. 24 mins)</label>
                    <input
                      type="text"
                      value={editingLessonInfo.lessonData.duration}
                      onChange={(e) =>
                        setEditingLessonInfo({
                          ...editingLessonInfo,
                          lessonData: { ...editingLessonInfo.lessonData, duration: e.target.value }
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0d0628] border border-purple-400/30 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Free Preview Lesson</label>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingLessonInfo({
                          ...editingLessonInfo,
                          lessonData: {
                            ...editingLessonInfo.lessonData,
                            previewable: !editingLessonInfo.lessonData.previewable
                          }
                        })
                      }
                      className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center justify-center gap-2 ${
                        editingLessonInfo.lessonData.previewable
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                          : 'bg-white/5 border-purple-400/20 text-purple-300'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{editingLessonInfo.lessonData.previewable ? 'Enabled (Public Preview)' : 'Disabled (Enrolled Only)'}</span>
                    </button>
                  </div>
                </div>

                {/* Video Stream URL */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-purple-200">Video Embed URL (YouTube / Vimeo / MP4 Link)</label>
                  <input
                    type="text"
                    value={editingLessonInfo.lessonData.videoUrl || ''}
                    onChange={(e) =>
                      setEditingLessonInfo({
                        ...editingLessonInfo,
                        lessonData: { ...editingLessonInfo.lessonData, videoUrl: e.target.value }
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0d0628] border border-purple-400/30 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Lesson Notes / Transcript */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-purple-200">Lesson Notes & Key Takeaways (Markdown supported)</label>
                  <textarea
                    rows={4}
                    value={editingLessonInfo.lessonData.notes || ''}
                    onChange={(e) =>
                      setEditingLessonInfo({
                        ...editingLessonInfo,
                        lessonData: { ...editingLessonInfo.lessonData, notes: e.target.value }
                      })
                    }
                    placeholder="Enter key concepts, architecture bullet points, code snippets..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0d0628] border border-purple-400/30 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                {/* Attached Downloadable Resources */}
                <div className="space-y-2 pt-2 border-t border-purple-500/20">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-purple-200">Downloadable Resources & Files</label>
                    <button
                      type="button"
                      onClick={() => {
                        const newRes = {
                          id: `res-${Date.now()}`,
                          title: 'New_Resource_File.pdf',
                          type: 'pdf',
                          size: '3.5 MB',
                          url: '#'
                        };
                        const currentRes = editingLessonInfo.lessonData.resources || [];
                        setEditingLessonInfo({
                          ...editingLessonInfo,
                          lessonData: {
                            ...editingLessonInfo.lessonData,
                            resources: [...currentRes, newRes]
                          }
                        });
                      }}
                      className="px-2.5 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-400/30 text-[10px] font-bold cursor-pointer"
                    >
                      + Add File Attachment
                    </button>
                  </div>

                  <div className="space-y-2">
                    {(editingLessonInfo.lessonData.resources || []).map((res, rIdx) => (
                      <div
                        key={res.id || rIdx}
                        className="flex items-center gap-2 bg-[#0d0628] p-2.5 rounded-xl border border-purple-400/20"
                      >
                        <FileDown className="w-4 h-4 text-amber-300 shrink-0" />
                        <input
                          type="text"
                          value={res.title}
                          onChange={(e) => {
                            const updatedRes = [...editingLessonInfo.lessonData.resources];
                            updatedRes[rIdx].title = e.target.value;
                            setEditingLessonInfo({
                              ...editingLessonInfo,
                              lessonData: { ...editingLessonInfo.lessonData, resources: updatedRes }
                            });
                          }}
                          className="flex-1 bg-transparent text-xs text-white focus:outline-none"
                        />
                        <input
                          type="text"
                          value={res.size}
                          onChange={(e) => {
                            const updatedRes = [...editingLessonInfo.lessonData.resources];
                            updatedRes[rIdx].size = e.target.value;
                            setEditingLessonInfo({
                              ...editingLessonInfo,
                              lessonData: { ...editingLessonInfo.lessonData, resources: updatedRes }
                            });
                          }}
                          className="w-16 bg-transparent text-[10px] text-purple-300 focus:outline-none text-right"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updatedRes = editingLessonInfo.lessonData.resources.filter((_, i) => i !== rIdx);
                            setEditingLessonInfo({
                              ...editingLessonInfo,
                              lessonData: { ...editingLessonInfo.lessonData, resources: updatedRes }
                            });
                          }}
                          className="p-1 text-purple-400 hover:text-red-300"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-purple-500/20">
                <button
                  type="button"
                  onClick={() => setEditingLessonInfo(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-purple-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveLessonModal}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#120738] font-black text-xs shadow-lg cursor-pointer"
                >
                  Save Lesson Content
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
