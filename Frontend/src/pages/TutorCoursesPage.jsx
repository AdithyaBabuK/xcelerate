import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  PlusCircle,
  Edit,
  Trash2,
  Users,
  DollarSign,
  Star,
  FileUp,
  X,
  CheckCircle2,
  Sparkles,
  Layers,
  Video,
  FileText,
  FileDown
} from 'lucide-react';
import { allCourses } from '../data/extendedMockData';
import { TutorCourseEditPage } from './TutorCourseEditPage';

/**
 * TutorCoursesPage Component
 * Tutor course management interface for listing published courses, creating new courses,
 * editing video lessons, notes, resources, and configuring pricing.
 */
export const TutorCoursesPage = ({ onPreviewCourse }) => {
  const [courses, setCourses] = useState(allCourses.slice(0, 4));
  
  // Dedicated Curriculum Edit View State
  const [selectedCourseForEdit, setSelectedCourseForEdit] = useState(null);

  // Quick Create Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Artificial Intelligence');
  const [formPrice, setFormPrice] = useState('199');
  const [formDescription, setFormDescription] = useState('');

  const handleOpenCreate = () => {
    setFormTitle('');
    setFormCategory('Artificial Intelligence');
    setFormPrice('199');
    setFormDescription('');
    setIsCreateModalOpen(true);
  };

  const handleCreateCourseSubmit = (e) => {
    e.preventDefault();
    const newCourse = {
      id: `course-${Date.now()}`,
      title: formTitle || 'New Masterclass Course',
      category: formCategory,
      price: parseInt(formPrice) || 199,
      description: formDescription || 'Hands-on curriculum created with Xcelerate Studio.',
      duration: '8 Weeks',
      rating: 5.0,
      enrolled: '1 Enrolled',
      banner: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=800',
      instructor: 'You (Tutor)',
      instructorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800',
      curriculum: [
        {
          moduleTitle: 'Module 1: Introduction & Foundation',
          lessons: [
            {
              id: `m1-l1-${Date.now()}`,
              title: '1.1 Overview & Architecture',
              duration: '15 mins',
              type: 'video',
              videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
              previewable: true,
              notes: 'Key foundational concepts and environment setup instructions.',
              resources: [
                { id: `r1-${Date.now()}`, title: 'Course_Overview_Notes.pdf', type: 'pdf', size: '2.1 MB', url: '#' }
              ]
            }
          ]
        }
      ]
    };
    setCourses([newCourse, ...courses]);
    setIsCreateModalOpen(false);
    // Automatically open curriculum editor for newly created course
    setSelectedCourseForEdit(newCourse);
  };

  const handleSaveUpdatedCourse = (updatedCourseData) => {
    setCourses(courses.map((c) => (c.id === updatedCourseData.id ? updatedCourseData : c)));
  };

  // If a course is selected for editing, render TutorCourseEditPage
  if (selectedCourseForEdit) {
    return (
      <TutorCourseEditPage
        course={selectedCourseForEdit}
        onSave={handleSaveUpdatedCourse}
        onBack={() => setSelectedCourseForEdit(null)}
        onPreview={onPreviewCourse}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-10 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-[#1f0b63] via-[#331398] to-[#18074d] rounded-3xl p-8 border border-purple-500/20 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-white">Course Management</h1>
            <p className="text-xs text-purple-200/80 mt-1">
              Publish and update your learning courses, edit video lessons, attach downloadable resources, and set pricing.
            </p>
          </div>

          <button
            onClick={handleOpenCreate}
            className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#120738] font-black text-xs shadow-xl transition-all cursor-pointer flex items-center gap-2 shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Course</span>
          </button>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course) => {
            const moduleCount = course.curriculum ? course.curriculum.length : 0;
            const lessonCount = course.curriculum
              ? course.curriculum.reduce((acc, m) => acc + (m.lessons ? m.lessons.length : 0), 0)
              : 0;

            return (
              <div
                key={course.id}
                className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-4 hover:border-purple-400/30 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-purple-500/20 text-purple-300 border border-purple-400/30 px-3 py-1 rounded-full text-xs font-bold">
                      {course.category}
                    </span>
                    <span className="text-amber-300 font-mono font-black text-sm">
                      ${course.price}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-white">{course.title}</h3>
                  <p className="text-xs text-purple-200/80 line-clamp-2">{course.description}</p>

                  <div className="flex items-center gap-4 text-xs text-purple-300 pt-2 border-t border-purple-500/20">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {course.enrolled}
                    </span>
                    <span className="flex items-center gap-1 font-bold text-amber-300">
                      <Star className="w-3.5 h-3.5 fill-amber-300" />
                      {course.rating}
                    </span>
                    <span className="flex items-center gap-1 text-purple-300 font-medium">
                      <Layers className="w-3.5 h-3.5 text-purple-400" />
                      {moduleCount} Modules ({lessonCount} Lessons)
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-4 border-t border-purple-500/15">
                  <button
                    onClick={() => setSelectedCourseForEdit(course)}
                    className="flex-1 min-w-0 py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-lg border border-purple-400/30 transition-all whitespace-nowrap"
                  >
                    <Edit className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="whitespace-nowrap truncate">Edit Course</span>
                  </button>
                  <button
                    onClick={() => onPreviewCourse && onPreviewCourse(course)}
                    className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer border border-white/10 transition-all whitespace-nowrap shrink-0"
                    title="Preview how students learn"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="whitespace-nowrap">Student View</span>
                  </button>
                  <button
                    onClick={() => setCourses(courses.filter((c) => c.id !== course.id))}
                    className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 transition-all cursor-pointer shrink-0"
                    title="Delete Course"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Create Course Modal */}
        <AnimatePresence>
          {isCreateModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-[#150a3c] border border-purple-400/40 rounded-3xl p-6 md:p-8 max-w-xl w-full shadow-2xl space-y-6"
              >
                <div className="flex items-center justify-between border-b border-purple-500/20 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 font-bold">
                      <PlusCircle className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-black text-white">Create New Course</h3>
                  </div>
                  <button
                    onClick={() => setIsCreateModalOpen(false)}
                    className="p-2 rounded-xl bg-white/5 text-purple-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleCreateCourseSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Course Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Masterclass in Agentic AI Workflows"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0d0628] border border-purple-400/30 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-purple-200">Category</label>
                      <select
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#0d0628] border border-purple-400/30 text-xs text-white focus:outline-none focus:border-amber-400"
                      >
                        <option value="Artificial Intelligence">Artificial Intelligence</option>
                        <option value="Web Development">Web Development</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="DevOps & Cloud">DevOps & Cloud</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-purple-200">Price ($ USD)</label>
                      <input
                        type="number"
                        value={formPrice}
                        onChange={(e) => setFormPrice(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#0d0628] border border-purple-400/30 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Description</label>
                    <textarea
                      rows={3}
                      placeholder="Brief overview of course outcome..."
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0d0628] border border-purple-400/30 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-purple-500/20">
                    <button
                      type="button"
                      onClick={() => setIsCreateModalOpen(false)}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold text-purple-300 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#120738] font-black text-xs shadow-lg cursor-pointer"
                    >
                      Create & Open Curriculum Editor
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
