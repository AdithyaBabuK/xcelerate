import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  ThumbsUp,
  Search,
  PlusCircle,
  CheckCircle2,
  Sparkles,
  Send,
  X,
  ChevronRight,
  Award,
  MessageCircle,
  Clock
} from 'lucide-react';
import { communityThreads } from '../data/extendedMockData';

/**
 * CommunityPage Component
 * Student Community forum allowing learners to ask questions, solve course queries,
 * upvote discussions, and get verified answers directly from peers & instructor dignitaries.
 */
export const CommunityPage = () => {
  const [threads, setThreads] = useState(communityThreads);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChannel, setSelectedChannel] = useState('All');
  const [isAskModalOpen, setIsAskModalOpen] = useState(false);

  // Active Thread Modal State for full Q&A discussion
  const [activeThread, setActiveThread] = useState(null);
  const [newAnswerText, setNewAnswerText] = useState('');
  const [answerSuccessMsg, setAnswerSuccessMsg] = useState(false);

  // New Question Form state
  const [newTitle, setNewTitle] = useState('');
  const [newChannel, setNewChannel] = useState('Web Development');
  const [newContent, setNewContent] = useState('');

  const channels = ['All', 'Artificial Intelligence', 'Web Development', 'UI/UX Design', 'General Q&A'];

  const filteredThreads = threads.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesChannel = selectedChannel === 'All' || t.channel === selectedChannel;
    return matchesSearch && matchesChannel;
  });

  const handleUpvoteQuestion = (id, e) => {
    if (e) e.stopPropagation();
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, upvotes: t.upvotes + 1 } : t))
    );
    if (activeThread && activeThread.id === id) {
      setActiveThread((prev) => ({ ...prev, upvotes: prev.upvotes + 1 }));
    }
  };

  const handleUpvoteAnswer = (threadId, answerId) => {
    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== threadId) return t;
        const updatedAnswers = (t.answers || []).map((ans) =>
          ans.id === answerId ? { ...ans, upvotes: (ans.upvotes || 0) + 1 } : ans
        );
        return { ...t, answers: updatedAnswers };
      })
    );

    if (activeThread && activeThread.id === threadId) {
      setActiveThread((prev) => {
        const updatedAnswers = (prev.answers || []).map((ans) =>
          ans.id === answerId ? { ...ans, upvotes: (ans.upvotes || 0) + 1 } : ans
        );
        return { ...prev, answers: updatedAnswers };
      });
    }
  };

  const handleCreateQuestion = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created = {
      id: `th-${Date.now()}`,
      author: 'Alex Richard',
      authorRole: 'Learner',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      title: newTitle,
      channel: newChannel,
      content: newContent,
      upvotes: 1,
      answersCount: 0,
      timeAgo: 'Just now',
      resolved: false,
      answers: []
    };

    setThreads([created, ...threads]);
    setNewTitle('');
    setNewContent('');
    setIsAskModalOpen(false);
  };

  const handleAddAnswer = (e) => {
    e.preventDefault();
    if (!newAnswerText.trim() || !activeThread) return;

    const newAns = {
      id: `ans-${Date.now()}`,
      author: 'Alex Richard',
      authorTitle: 'Learner (You)',
      isDignitary: false,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      content: newAnswerText.trim(),
      upvotes: 1,
      timeAgo: 'Just now'
    };

    const updatedThreadAnswers = [...(activeThread.answers || []), newAns];
    const updatedCount = updatedThreadAnswers.length;

    // Update in main state
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? { ...t, answers: updatedThreadAnswers, answersCount: updatedCount }
          : t
      )
    );

    // Update active thread modal state
    setActiveThread((prev) => ({
      ...prev,
      answers: updatedThreadAnswers,
      answersCount: updatedCount
    }));

    setNewAnswerText('');
    setAnswerSuccessMsg(true);
    setTimeout(() => setAnswerSuccessMsg(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-10 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-[#1c0a5e] via-[#2d1288] to-[#160847] rounded-3xl p-8 border border-purple-500/20 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-bold mb-3">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Peer & Dignitary Q&A Forum</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white">Student Community</h1>
            <p className="text-xs text-purple-200/80 mt-1 max-w-xl">
              Click on any question below to view all answers, upvote solutions, or post your own response to help fellow learners!
            </p>
          </div>

          <button
            onClick={() => setIsAskModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-xl shadow-purple-600/30 transition-all cursor-pointer flex items-center gap-2 shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Ask a Question</span>
          </button>
        </div>

        {/* Filter Channels & Search Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#150a3c] p-3.5 sm:p-4 rounded-2xl border border-purple-500/20">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            {channels.map((chan) => (
              <button
                key={chan}
                onClick={() => setSelectedChannel(chan)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold shrink-0 transition-all cursor-pointer whitespace-nowrap ${
                  selectedChannel === chan
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-white/5 text-purple-200/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {chan}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-300" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search community queries..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-purple-300/50 outline-none focus:border-purple-400"
            />
          </div>
        </div>

        {/* Discussions List */}
        <div className="space-y-4">
          {filteredThreads.map((thread) => {
            const hasVerified = thread.answers && thread.answers.some((a) => a.isDignitary);
            const totalAnswers = thread.answers ? thread.answers.length : (thread.answersCount || 0);

            return (
              <motion.div
                key={thread.id}
                whileHover={{ y: -3 }}
                onClick={() => setActiveThread(thread)}
                className="bg-[#150a3c] border border-purple-500/20 hover:border-purple-400/50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl space-y-3 sm:space-y-4 cursor-pointer group transition-all"
              >
                {/* Question Header */}
                <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={thread.avatar}
                      alt={thread.author}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-purple-400/30 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-white truncate max-w-[120px] sm:max-w-none">{thread.author}</span>
                        <span className="text-[10px] text-purple-300 bg-white/5 px-2 py-0.5 rounded-full shrink-0">
                          {thread.authorRole}
                        </span>
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-purple-300/60">{thread.timeAgo}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap shrink-0 ml-auto sm:ml-0">
                    {hasVerified && (
                      <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        <span>Solved</span>
                      </span>
                    )}
                    <span className="bg-purple-500/20 text-purple-300 border border-purple-400/30 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold whitespace-nowrap">
                      {thread.channel}
                    </span>
                  </div>
                </div>

                {/* Title & Body */}
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-purple-300 transition-colors flex items-start justify-between gap-2">
                    <span className="leading-snug">{thread.title}</span>
                    <ChevronRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform shrink-0 mt-0.5" />
                  </h3>
                  <p className="text-xs text-purple-200/80 leading-relaxed line-clamp-2">{thread.content}</p>
                </div>

                {/* Top Answer Snippet Preview if available */}
                {thread.answers && thread.answers.length > 0 && (
                  <div className="bg-purple-950/40 border border-purple-500/25 p-3 rounded-xl sm:rounded-2xl text-xs space-y-1">
                    <div className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Top Solution Preview ({thread.answers[0].author})</span>
                    </div>
                    <p className="text-purple-200/80 line-clamp-2 text-[11px]">
                      "{thread.answers[0].content}"
                    </p>
                  </div>
                )}

                {/* Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-purple-500/15 text-xs">
                  <button
                    onClick={(e) => handleUpvoteQuestion(thread.id, e)}
                    className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-purple-200 hover:text-white transition-colors cursor-pointer text-[11px] sm:text-xs shrink-0"
                  >
                    <ThumbsUp className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-300" />
                    <span>Upvote ({thread.upvotes})</span>
                  </button>

                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-purple-300 group-hover:text-white transition-colors flex-wrap">
                    <MessageCircle className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span>{totalAnswers} Answers</span>
                    <span className="text-[10px] text-purple-400/80 underline ml-0.5 sm:ml-1 whitespace-nowrap">View Thread →</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* THREAD DETAILS MODAL (FULL QUESTION & ALL ANSWERS) */}
        <AnimatePresence>
          {activeThread && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#180947] border border-purple-500/30 rounded-3xl p-6 md:p-8 max-w-3xl w-full text-white shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto"
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between gap-2 border-b border-purple-500/20 pb-3 sm:pb-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="bg-purple-600 text-white px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold truncate">
                      {activeThread.channel}
                    </span>
                    <span className="text-[11px] sm:text-xs text-purple-300 font-semibold truncate">Discussion Thread</span>
                  </div>
                  <button
                    onClick={() => setActiveThread(null)}
                    className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-purple-300 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Original Question Header */}
                <div className="space-y-3 bg-[#120638] p-3.5 sm:p-5 rounded-2xl border border-purple-500/20">
                  <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={activeThread.avatar}
                        alt={activeThread.author}
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-purple-400 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5 flex-wrap">
                          <span className="truncate max-w-[130px] sm:max-w-none">{activeThread.author}</span>
                          <span className="text-[10px] text-purple-300 bg-white/10 px-2 py-0.5 rounded-full shrink-0">
                            {activeThread.authorRole}
                          </span>
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-purple-300/70">{activeThread.timeAgo}</div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleUpvoteQuestion(activeThread.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-xl bg-purple-600/30 border border-purple-400/30 hover:bg-purple-600/50 text-amber-300 font-bold text-[11px] sm:text-xs transition-colors cursor-pointer shrink-0 ml-auto sm:ml-0"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 fill-amber-300" />
                      <span>{activeThread.upvotes} Upvotes</span>
                    </button>
                  </div>

                  <h2 className="text-base sm:text-xl font-black text-white leading-snug">{activeThread.title}</h2>
                  <p className="text-xs sm:text-sm text-purple-200/90 leading-relaxed whitespace-pre-line">
                    {activeThread.content}
                  </p>
                </div>

                {/* Answers List */}
                <div className="space-y-3 sm:space-y-4 pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs sm:text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>Answers & Solutions ({activeThread.answers?.length || 0})</span>
                    </h3>
                    <span className="text-[10px] sm:text-[11px] text-purple-300">Sorted by Top Upvotes</span>
                  </div>

                  {activeThread.answers && activeThread.answers.length > 0 ? (
                    <div className="space-y-3">
                      {activeThread.answers.map((ans) => (
                        <div
                          key={ans.id}
                          className={`p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border text-xs space-y-2.5 transition-all ${
                            ans.isDignitary
                              ? 'bg-gradient-to-r from-purple-950/80 to-indigo-950/80 border-amber-400/40 shadow-lg shadow-purple-900/20'
                              : 'bg-white/5 border-white/10'
                          }`}
                        >
                          <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={ans.avatar}
                                alt={ans.author}
                                className="w-8 h-8 rounded-full object-cover border border-purple-300 shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-bold text-white text-xs truncate max-w-[120px] sm:max-w-none">{ans.author}</span>
                                  {ans.isDignitary && (
                                    <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 shrink-0">
                                      <Award className="w-3 h-3" />
                                      <span>Verified Tutor</span>
                                    </span>
                                  )}
                                  <span className="text-[10px] text-purple-300/80 shrink-0">{ans.authorTitle}</span>
                                </div>
                                <div className="text-[10px] text-purple-300/60">{ans.timeAgo}</div>
                              </div>
                            </div>

                            <button
                              onClick={() => handleUpvoteAnswer(activeThread.id, ans.id)}
                              className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-purple-200 font-bold text-[11px] transition-colors cursor-pointer shrink-0 ml-auto sm:ml-0"
                            >
                              <ThumbsUp className="w-3 h-3 text-amber-300" />
                              <span>{ans.upvotes || 0}</span>
                            </button>
                          </div>

                          <p className="text-purple-100 text-xs leading-relaxed whitespace-pre-line pl-0 sm:pl-10">
                            {ans.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center text-xs text-purple-300/80">
                      No answers posted yet. Be the first to help answer this query!
                    </div>
                  )}
                </div>

                {/* Post Answer Form */}
                <div className="pt-4 border-t border-purple-500/20 space-y-3">
                  <h4 className="text-xs font-bold text-purple-200">Post Your Solution or Answer</h4>

                  {answerSuccessMsg && (
                    <div className="bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Your solution has been published to the thread!</span>
                    </div>
                  )}

                  <form onSubmit={handleAddAnswer} className="space-y-3">
                    <textarea
                      required
                      value={newAnswerText}
                      onChange={(e) => setNewAnswerText(e.target.value)}
                      rows={3}
                      placeholder="Write your explanation or code solution here..."
                      className="w-full bg-white/5 border border-white/15 rounded-2xl p-4 text-xs text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
                    />

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-2"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Answer</span>
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Ask Question Modal */}
        <AnimatePresence>
          {isAskModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-[#190c4d] border border-purple-500/30 rounded-3xl p-6 max-w-lg w-full text-white shadow-2xl space-y-4"
              >
                <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
                  <h3 className="text-lg font-black text-white">Ask Community Query</h3>
                  <button
                    onClick={() => setIsAskModalOpen(false)}
                    className="p-1 rounded-full text-purple-300 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleCreateQuestion} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Channel</label>
                    <select
                      value={newChannel}
                      onChange={(e) => setNewChannel(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-400"
                    >
                      <option value="Artificial Intelligence" className="bg-[#120738]">Artificial Intelligence</option>
                      <option value="Web Development" className="bg-[#120738]">Web Development</option>
                      <option value="UI/UX Design" className="bg-[#120738]">UI/UX Design</option>
                      <option value="General Q&A" className="bg-[#120738]">General Q&A</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Question Title</label>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. How to prevent hydration errors in Next.js Server Actions?"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-purple-200 mb-1">Detailed Explanation</label>
                    <textarea
                      required
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      rows={4}
                      placeholder="Include code snippets or context..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-xs text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    Publish Community Question
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
