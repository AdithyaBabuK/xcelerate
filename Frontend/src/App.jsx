import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeaderHero } from './components/HeaderHero';
import { AwaitsSection } from './components/AwaitsSection';
import { MilestonesSection } from './components/MilestonesSection';
import { LeaderboardSection } from './components/LeaderboardSection';
import { JoinJourneySection } from './components/JoinJourneySection';
import { Footer } from './components/Footer';
import { IntroAnimation } from './components/IntroAnimation';
import { ThemeLoader } from './components/ThemeLoader';

// Modals
import { VideoModal } from './components/VideoModal';
import { CandidateModal } from './components/CandidateModal';
import { AuthModal } from './components/AuthModal';
import { TutorModal } from './components/TutorModal';
import { clearAuthSession } from './api/client';

// Pages
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LmsDashboardPage } from './pages/LmsDashboardPage';
import { LmsCoursePlayerPage } from './pages/LmsCoursePlayerPage';
import { LmsLeaderboardPage } from './pages/LmsLeaderboardPage';
import { CommunityPage } from './pages/CommunityPage';
import { LearnerProfilePage } from './pages/LearnerProfilePage';

// Tutor Pages
import { TutorDashboardPage } from './pages/TutorDashboardPage';
import { TutorCoursesPage } from './pages/TutorCoursesPage';
import { TutorStudentsPage } from './pages/TutorStudentsPage';
import { TutorCommunityPage } from './pages/TutorCommunityPage';
import { TutorProfilePage } from './pages/TutorProfilePage';

/**
 * Main Root Component - App
 * Assembles all pages and modals into a cohesive SPA experience.
 * Supports system-wide light & dark theme toggling.
 */
export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activePage, setActivePage] = useState('home');
  const [selectedCourseId, setSelectedCourseId] = useState('course-1');
  const [previewCourseData, setPreviewCourseData] = useState(null);
  const [isPreviewFromTutor, setIsPreviewFromTutor] = useState(false);
  const [theme, setTheme] = useState('dark'); // 'dark' | 'light'

  // Async Theme Loader State for Page Transitions
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('LOADING XCELERATE MODULES...');

  // Helper function to trigger brief page loading feedback
  const triggerPageLoader = (targetPage, text = 'SYNCING NEURAL LMS...') => {
    setLoadingText(text);
    setIsPageLoading(true);
    setTimeout(() => {
      setActivePage(targetPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        setIsPageLoading(false);
      }, 150);
    }, 280);
  };

  const handlePreviewCourseAsStudent = (courseData) => {
    setPreviewCourseData(courseData);
    setIsPreviewFromTutor(true);
    if (courseData && courseData.id) {
      setSelectedCourseId(courseData.id);
    }
    triggerPageLoader('lms-course', 'LAUNCHING STUDENT LEARNING ENVIRONMENT...');
  };

  // Saved Courses / Wishlist State
  const [savedCourseIds, setSavedCourseIds] = useState(['course-1', 'course-2']);

  // User Auth State & Account Role Switching
  const defaultLearner = {
    name: 'Alex Johnson',
    email: 'alex.johnson@xcelerate.edu',
    role: 'Learner',
    avatar: null
  };

  const defaultTutor = {
    name: 'Dr. David Reynolds',
    email: 'david.reynolds@xcelerate.edu',
    role: 'Tutor',
    avatar: null
  };

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [pendingRoute, setPendingRoute] = useState(null);

  // Clear session token & storage on site launch/first open so user opens as Guest role
  useEffect(() => {
    clearAuthSession();
  }, []);

  const handleSwitchRole = (targetRole) => {
    setIsLoggedIn(true);
    let newRole = targetRole;
    if (!newRole) {
      newRole = user?.role === 'Tutor' ? 'Learner' : 'Tutor';
    }

    if (newRole === 'Tutor') {
      setUser(defaultTutor);
      triggerPageLoader('tutor-dashboard', 'SWITCHING TO TUTOR STUDIO ROLE...');
    } else {
      setUser(defaultLearner);
      triggerPageLoader('lms-dashboard', 'SWITCHING TO LEARNER PORTAL ROLE...');
    }
  };

  const handleToggleBookmark = (courseId) => {
    setSavedCourseIds((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
  };

  // Sync theme class to html/body
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
      document.body.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  // Modals
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: 'login' });
  const [isTutorModalOpen, setIsTutorModalOpen] = useState(false);

  // Guest Allowed Routes
  const GUEST_ALLOWED_PAGES = ['home', 'courses', 'course-detail', 'leaderboard'];

  // Helper Navigation Functions with Guest Gating
  const handleNavigate = (pageId) => {
    if (!isLoggedIn && !GUEST_ALLOWED_PAGES.includes(pageId)) {
      // Locked route for guest -> prompt login
      setPendingRoute(pageId);
      setAuthModal({ isOpen: true, mode: 'login' });
      return;
    }

    triggerPageLoader(pageId, `LOADING ${pageId.toUpperCase().replace('-', ' ')}...`);
  };

  const handleSelectCourse = (courseId) => {
    setSelectedCourseId(courseId);
    triggerPageLoader('course-detail', 'PREPARING COURSE CURRICULUM...');
  };

  const handleOpenCheckout = (courseId) => {
    if (!isLoggedIn) {
      setSelectedCourseId(courseId);
      setPendingRoute('checkout');
      setAuthModal({ isOpen: true, mode: 'login' });
      return;
    }
    setSelectedCourseId(courseId);
    triggerPageLoader('checkout', 'INITIALIZING SECURE CHECKOUT...');
  };

  const handleLoginSuccess = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);

    if (pendingRoute) {
      setActivePage(pendingRoute);
      setPendingRoute(null);
    }
  };

  const handleLogout = () => {
    clearAuthSession();
    setIsLoggedIn(false);
    setUser(null);
    setPendingRoute(null);
    if (!GUEST_ALLOWED_PAGES.includes(activePage)) {
      setActivePage('home');
    }
  };

  const handleToggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={`min-h-screen font-sans antialiased flex flex-col transition-colors duration-300 ${
      theme === 'dark'
        ? 'bg-[#0b051b] text-white selection:bg-purple-500 selection:text-white'
        : 'bg-slate-50 text-slate-900 selection:bg-purple-500 selection:text-white'
    }`}>
      
      {/* Intro Entrance Animation Overlay */}
      <AnimatePresence>
        {showIntro && (
          <IntroAnimation
            onComplete={() => setShowIntro(false)}
            isLight={theme === 'light'}
          />
        )}
      </AnimatePresence>

      {/* Dynamic Theme-Aware Page Transition Loader */}
      <AnimatePresence>
        {isPageLoading && (
          <ThemeLoader
            size="fullscreen"
            text={loadingText}
            isLight={theme === 'light'}
          />
        )}
      </AnimatePresence>
      
      {/* Universal Top Navigation Header (Rendered for Inner Pages; Home Page uses HeaderHero's integrated navbar) */}
      {activePage !== 'home' && (
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          onOpenAuth={(mode) => setAuthModal({ isOpen: true, mode })}
          theme={theme}
          isLoggedIn={isLoggedIn}
          user={user}
          onLogout={handleLogout}
          onSwitchRole={handleSwitchRole}
        />
      )}

      {/* Main Page Router Switcher */}
      <main className="flex-1">
        
        {/* 1. Home Page View */}
        {activePage === 'home' && (
          <div className="space-y-12 pb-12">
            <HeaderHero
              onOpenAuth={(mode) => setAuthModal({ isOpen: true, mode })}
              onSearchCourse={() => handleNavigate('courses')}
              activePage={activePage}
              onNavigate={handleNavigate}
              theme={theme}
              isLoggedIn={isLoggedIn}
              user={user}
              onLogout={handleLogout}
              onSwitchRole={handleSwitchRole}
            />
            <AwaitsSection onOpenVideo={() => setIsVideoOpen(true)} />
            <MilestonesSection />
            <LeaderboardSection
              onSelectCandidate={(cand) => setSelectedCandidate(cand)}
              onNavigate={handleNavigate}
            />
            <JoinJourneySection
              onBecomeTutor={() => {
                if (!isLoggedIn) {
                  setPendingRoute('tutor-dashboard');
                  setAuthModal({ isOpen: true, mode: 'login' });
                } else {
                  setIsTutorModalOpen(true);
                }
              }}
            />
          </div>
        )}

        {/* 2. Learner Perspective Pages */}
        {activePage === 'courses' && (
          <CoursesPage
            onSelectCourse={handleSelectCourse}
            onDirectCheckout={handleOpenCheckout}
            savedCourseIds={savedCourseIds}
            onToggleBookmark={handleToggleBookmark}
            isLoggedIn={isLoggedIn}
          />
        )}

        {activePage === 'course-detail' && (
          <CourseDetailPage
            courseId={selectedCourseId}
            onBack={() => handleNavigate('courses')}
            onOpenCheckout={handleOpenCheckout}
            onOpenVideoPreview={() => setIsVideoOpen(true)}
            savedCourseIds={savedCourseIds}
            onToggleBookmark={handleToggleBookmark}
            isLoggedIn={isLoggedIn}
          />
        )}

        {activePage === 'checkout' && (
          <CheckoutPage
            courseId={selectedCourseId}
            onBack={() => handleNavigate('course-detail')}
            onSuccessNavigateLms={() => handleNavigate('lms-dashboard')}
          />
        )}

        {activePage === 'lms-dashboard' && (
          <LmsDashboardPage
            onResumeCourse={(courseId) => {
              setSelectedCourseId(courseId);
              handleNavigate('lms-course');
            }}
          />
        )}

        {activePage === 'lms-course' && (
          <LmsCoursePlayerPage
            courseId={selectedCourseId}
            customCourse={previewCourseData}
            isPreviewMode={isPreviewFromTutor}
            onBackToLms={() => {
              if (isPreviewFromTutor) {
                setIsPreviewFromTutor(false);
                setPreviewCourseData(null);
                handleNavigate('tutor-courses');
              } else {
                handleNavigate('lms-dashboard');
              }
            }}
          />
        )}

        {(activePage === 'leaderboard' || activePage === 'lms-leaderboard') && (
          <LmsLeaderboardPage
            onSelectCandidate={(cand) => setSelectedCandidate(cand)}
            theme={theme}
          />
        )}

        {activePage === 'community' && <CommunityPage />}

        {activePage === 'profile' && (
          <LearnerProfilePage
            user={user}
            savedCourseIds={savedCourseIds}
            onToggleBookmark={handleToggleBookmark}
            onNavigate={handleNavigate}
            onSelectCourse={handleSelectCourse}
            onDirectCheckout={handleOpenCheckout}
          />
        )}

        {/* 3. Tutor Perspective Pages */}
        {activePage === 'tutor-dashboard' && (
          <TutorDashboardPage onNavigateTutorTab={handleNavigate} />
        )}

        {activePage === 'tutor-courses' && (
          <TutorCoursesPage
            onPreviewCourse={handlePreviewCourseAsStudent}
          />
        )}

        {activePage === 'tutor-students' && <TutorStudentsPage />}

        {activePage === 'tutor-community' && <TutorCommunityPage />}

        {activePage === 'tutor-profile' && <TutorProfilePage user={user} />}

      </main>

      {/* Global Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
      />

      <CandidateModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />

      <AuthModal
        isOpen={authModal.isOpen}
        initialMode={authModal.mode}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        onLoginSuccess={handleLoginSuccess}
      />

      <TutorModal
        isOpen={isTutorModalOpen}
        onClose={() => setIsTutorModalOpen(false)}
      />

    </div>
  );
}
