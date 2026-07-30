import React, { useState } from 'react';
import { MessageSquare, CheckCircle2, Sparkles, Send, Megaphone } from 'lucide-react';
import { communityThreads } from '../data/extendedMockData';

/**
 * TutorCommunityPage Component
 * Tutor-focused query resolution center where instructors review student doubts,
 * provide official answers with "Verified Tutor Solution" badge, and post official announcements.
 */
export const TutorCommunityPage = () => {
  const [threads, setThreads] = useState(communityThreads);
  const [replyText, setReplyText] = useState({});
  const [announcementText, setAnnouncementText] = useState('');
  const [announcementPosted, setAnnouncementPosted] = useState(false);

  const handlePostAnswer = (threadId) => {
    const text = replyText[threadId];
    if (!text || !text.trim()) return;

    const newAns = {
      id: `ans-${Date.now()}`,
      author: 'You (Official Tutor)',
      authorTitle: 'Verified Course Tutor',
      isDignitary: true,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
      content: text,
      upvotes: 1,
      timeAgo: 'Just now'
    };

    setThreads(
      threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              resolved: true,
              answersCount: (t.answersCount || 0) + 1,
              answers: [...(t.answers || []), newAns]
            }
          : t
      )
    );

    setReplyText({ ...replyText, [threadId]: '' });
  };

  const handlePostAnnouncement = (e) => {
    e.preventDefault();
    if (!announcementText.trim()) return;
    setAnnouncementPosted(true);
    setTimeout(() => {
      setAnnouncementPosted(false);
      setAnnouncementText('');
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-10 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-[#1f0b63] via-[#331398] to-[#18074d] rounded-3xl p-8 border border-purple-500/20 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-white">Tutor Query Resolution Center</h1>
            <p className="text-xs text-purple-200/80 mt-1">
              Answer student course doubts with official verified badges and broadcast live class announcements.
            </p>
          </div>
        </div>

        {/* Post Broadcast Announcement Box */}
        <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-amber-300" />
            <span>Broadcast Announcement to All Enrolled Students</span>
          </h2>

          {announcementPosted ? (
            <div className="bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Announcement broadcasted to student notifications!</span>
            </div>
          ) : (
            <form onSubmit={handlePostAnnouncement} className="space-y-3">
              <textarea
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
                rows={2}
                placeholder="Broadcast a live lab link, assignment update, or Q&A schedule..."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs cursor-pointer"
              >
                Publish Broadcast
              </button>
            </form>
          )}
        </div>

        {/* Unresolved / Active Student Questions */}
        <div className="space-y-4">
          <h2 className="text-lg font-black text-white">Pending Student Queries</h2>

          {threads.map((thread) => (
            <div key={thread.id} className="bg-[#150a3c] border border-purple-500/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl space-y-3 sm:space-y-4">
              <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={thread.avatar}
                    alt={thread.author}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate max-w-[130px] sm:max-w-none">{thread.author}</div>
                    <div className="text-[10px] text-purple-300">{thread.channel}</div>
                  </div>
                </div>

                {thread.resolved ? (
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold flex items-center gap-1 shrink-0 ml-auto sm:ml-0">
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    <span>Answered</span>
                  </span>
                ) : (
                  <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold shrink-0 ml-auto sm:ml-0">
                    Needs Resolution
                  </span>
                )}
              </div>

              <h3 className="text-sm font-extrabold text-white">{thread.title}</h3>
              <p className="text-xs text-purple-200/80 leading-relaxed">{thread.content}</p>

              {/* Verified Answers */}
              {thread.answers && thread.answers.length > 0 && (
                <div className="bg-purple-950/40 p-3 rounded-2xl text-xs space-y-2 border border-purple-500/30">
                  {thread.answers.map((a) => (
                    <div key={a.id} className="space-y-1">
                      <div className="font-bold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{a.author} ({a.authorTitle})</span>
                      </div>
                      <p className="text-purple-200/90">{a.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Box */}
              <div className="flex gap-2 pt-2 border-t border-purple-500/15">
                <input
                  type="text"
                  value={replyText[thread.id] || ''}
                  onChange={(e) => setReplyText({ ...replyText, [thread.id]: e.target.value })}
                  placeholder="Type official tutor resolution answer..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-purple-300/40 outline-none focus:border-purple-400"
                />
                <button
                  onClick={() => handlePostAnswer(thread.id)}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs cursor-pointer"
                >
                  Post Answer
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
