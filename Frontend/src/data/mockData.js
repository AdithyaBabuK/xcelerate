// Import high-resolution generated 3D avatar assets matching the target design exactly
import candidateGoldImg from '../assets/images/candidate_girl_gold_1784997508069.jpg';
import candidateSilverImg from '../assets/images/candidate_boy_silver_1784997524031.jpg';
import candidateBronzeImg from '../assets/images/candidate_boy_bronze_1784997536292.jpg';
import tutorAneetaImg from '../assets/images/tutor_aneeta_avatar_1784997548879.jpg';

/**
 * Top candidates leaderboard array matching podium ranks 1-3 and runner-up list items 4-6
 */
export const topCandidatesData = [
  {
    id: 'c1',
    rank: 1,
    name: 'Sofia Chen',
    avatar: candidateGoldImg,
    role: 'Full Stack AI Engineer',
    score: 9940,
    badgeType: 'gold',
    coursesCompleted: 24,
    streakDays: 45,
    recentAchievement: 'Mastered Neural Architecture Search & React 19'
  },
  {
    id: 'c2',
    rank: 2,
    name: 'Marcus Vance',
    avatar: candidateSilverImg,
    role: 'Cloud Architect & DevOps',
    score: 9680,
    badgeType: 'silver',
    coursesCompleted: 21,
    streakDays: 38,
    recentAchievement: 'Completed Kubernetes & Microservices Certification'
  },
  {
    id: 'c3',
    rank: 3,
    name: 'Leo Thorne',
    avatar: candidateBronzeImg,
    role: 'Data Science Lead',
    score: 9420,
    badgeType: 'bronze',
    coursesCompleted: 19,
    streakDays: 31,
    recentAchievement: 'Top Performer in Machine Learning Bootcamp'
  },
  {
    id: 'c4',
    rank: 4,
    name: 'Alex Richard',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    role: 'Frontend UI Engineer',
    score: 9150,
    badgeType: 'standard',
    coursesCompleted: 16,
    streakDays: 28,
    recentAchievement: 'Completed Advanced Tailwind & Motion Animations'
  },
  {
    id: 'c5',
    rank: 5,
    name: 'Adharsh V',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    role: 'Backend Systems Developer',
    score: 8890,
    badgeType: 'standard',
    coursesCompleted: 15,
    streakDays: 22,
    recentAchievement: 'Built High-Throughput Node.js Microservices'
  },
  {
    id: 'c6',
    rank: 6,
    name: 'Viswa Ravi',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    role: 'Cybersecurity Analyst',
    score: 8640,
    badgeType: 'standard',
    coursesCompleted: 14,
    streakDays: 19,
    recentAchievement: 'Certified Information Systems Auditor'
  }
];

/**
 * Key platform milestones statistics rendered in offset glassmorphism cards
 */
export const milestonesData = [
  {
    id: 'm1',
    stat: '98%',
    title: 'Completion Rate',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    highlightColor: 'from-blue-600 to-indigo-600'
  },
  {
    id: 'm2',
    stat: '99%',
    title: 'Learner Satisfaction',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    highlightColor: 'from-indigo-600 to-purple-600'
  },
  {
    id: 'm3',
    stat: '85%',
    title: 'Placement Completed',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    highlightColor: 'from-violet-600 to-purple-700'
  }
];

/**
 * Interactive 3D stacked deck tutors cards
 */
export const tutorDeckData = [
  {
    id: 't1',
    name: 'Aneeta Manuel',
    avatar: tutorAneetaImg,
    roleTag: '♡ UI/UX Dep',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    rating: 4.9,
    studentsCount: '12.4k',
    department: 'UI/UX & Product Design'
  },
  {
    id: 't2',
    name: 'Dr. David Reynolds',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    roleTag: '⚡ AI & ML Lead',
    description: 'Expert in Generative AI, Neural Networks, and deep learning pipelines with over 10 years of industry experience.',
    rating: 4.95,
    studentsCount: '18.2k',
    department: 'Artificial Intelligence'
  },
  {
    id: 't3',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    roleTag: '🚀 Web Architecture',
    description: 'Specializes in high-performance React architectures, TypeScript best practices, and interactive canvas design.',
    rating: 4.88,
    studentsCount: '9.8k',
    department: 'Frontend Engineering'
  }
];

/**
 * Partner enterprise logos rendered in the hero pill shelf
 */
export const partnerLogos = ['Nasa', 'Cisco', 'Microsoft', 'IBM', 'Google', 'Adobe'];

/**
 * Searchable course catalog for header hero search bar popover
 */
export const sampleCourses = [
  { id: '1', title: 'Generative AI & LLM Systems Design', category: 'Artificial Intelligence', level: 'Advanced', rating: 4.9, enrolled: '4.2k', duration: '12 Weeks' },
  { id: '2', title: 'Full Stack React 19 & Next.js Masterclass', category: 'Web Development', level: 'Intermediate', rating: 4.95, enrolled: '8.5k', duration: '10 Weeks' },
  { id: '3', title: 'Interactive 3D WebGL & Motion Graphics', category: 'UI/UX Design', level: 'All Levels', rating: 4.88, enrolled: '3.1k', duration: '8 Weeks' },
  { id: '4', title: 'Cloud Native Microservices with Kubernetes', category: 'DevOps & Cloud', level: 'Advanced', rating: 4.92, enrolled: '5.6k', duration: '14 Weeks' },
];
