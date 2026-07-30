import candidateGoldImg from '../assets/images/candidate_girl_gold_1784997508069.jpg';
import candidateSilverImg from '../assets/images/candidate_boy_silver_1784997524031.jpg';
import candidateBronzeImg from '../assets/images/candidate_boy_bronze_1784997536292.jpg';
import tutorAneetaImg from '../assets/images/tutor_aneeta_avatar_1784997548879.jpg';

export { candidateGoldImg, candidateSilverImg, candidateBronzeImg, tutorAneetaImg };

export const allCourses = [
  {
    id: 'course-1',
    title: 'Generative AI & LLM Systems Design',
    category: 'Artificial Intelligence',
    level: 'Advanced',
    rating: 4.9,
    reviewsCount: 342,
    enrolled: '4,250',
    duration: '12 Weeks',
    price: 199,
    originalPrice: 299,
    instructor: 'Dr. David Reynolds',
    instructorTitle: 'AI & ML Lead @ Xcelerate',
    instructorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    banner: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=800',
    description: 'Master large language model orchestration, fine-tuning LLaMA & GPT models, RAG pipelines, vector storage with Pinecone, and agentic workflows.',
    learningObjectives: [
      'Build end-to-end RAG architecture with LangChain and LlamaIndex',
      'Fine-tune open-source LLMs using LoRA and QLoRA quantization',
      'Deploy low-latency AI microservices on Kubernetes',
      'Implement guardrails, evaluation benchmarks, and cost optimization'
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: Foundations of Generative AI & Transformers',
        lessons: [
          { id: 'm1-l1', title: '1.1 Introduction to Attention Mechanisms', duration: '24 mins', completed: true },
          { id: 'm1-l2', title: '1.2 Architecture of Transformer Encoders & Decoders', duration: '35 mins', completed: true },
          { id: 'm1-l3', title: '1.3 Tokenization Strategies & Vector Embeddings', duration: '18 mins', completed: false }
        ]
      },
      {
        moduleTitle: 'Module 2: RAG & Vector Database Engineering',
        lessons: [
          { id: 'm2-l1', title: '2.1 Vector Indexing: HNSW vs IVF-PQ', duration: '30 mins', completed: false },
          { id: 'm2-l2', title: '2.2 Advanced Chunking & Hybrid Search', duration: '42 mins', completed: false }
        ]
      }
    ],
    testimonials: [
      {
        id: 't-1',
        name: 'Elena Rostova',
        role: 'Senior ML Engineer at Anthropic',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        content: 'The depth of RAG architecture and agentic loops in this course helped me level up my production systems instantly!'
      },
      {
        id: 't-2',
        name: 'Michael Chang',
        role: 'AI Researcher at DeepMind',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        content: 'Hands-down the most practical LLM systems course on the internet.'
      }
    ]
  },
  {
    id: 'course-2',
    title: 'Full Stack React 19 & Next.js Masterclass',
    category: 'Web Development',
    level: 'Intermediate',
    rating: 4.95,
    reviewsCount: 520,
    enrolled: '8,500',
    duration: '10 Weeks',
    price: 149,
    originalPrice: 229,
    instructor: 'Sarah Jenkins',
    instructorTitle: 'Principal Frontend Architect',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    banner: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
    description: 'Build enterprise Next.js applications leveraging React Server Components, Server Actions, Tailwind v4, Motion, and real-time WebSockets.',
    learningObjectives: [
      'Master React 19 Server Components, useActionState, and optimistic UI updates',
      'Deploy full-stack SSR/ISR applications with Edge Middleware',
      'Integrate Auth, Stripe, Prisma, and PostgreSQL database logic',
      'Achieve 100/100 Core Web Vitals performance scores'
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: React 19 Paradigms & Concurrent Mode',
        lessons: [
          { id: 'm1-l1', title: '1.1 Deep Dive into Server Components', duration: '20 mins', completed: true },
          { id: 'm1-l2', title: '1.2 Server Actions & Form Status Hooks', duration: '28 mins', completed: true }
        ]
      },
      {
        moduleTitle: 'Module 2: Next.js App Router Architecture',
        lessons: [
          { id: 'm2-l1', title: '2.1 Streaming with Suspense & Layouts', duration: '35 mins', completed: false }
        ]
      }
    ],
    testimonials: [
      {
        id: 't-3',
        name: 'Jordan Belfort',
        role: 'Tech Lead at Stripe',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
        content: 'Transformed our frontend workflow completely. The React 19 section is gold.'
      }
    ]
  },
  {
    id: 'course-3',
    title: 'Interactive 3D WebGL & Motion Graphics',
    category: 'UI/UX Design',
    level: 'All Levels',
    rating: 4.88,
    reviewsCount: 189,
    enrolled: '3,120',
    duration: '8 Weeks',
    price: 129,
    originalPrice: 189,
    instructor: 'Aneeta Manuel',
    instructorTitle: 'UI/UX Department Lead',
    instructorAvatar: tutorAneetaImg,
    banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
    description: 'Craft stunning 3D web experiences using Three.js, React Three Fiber, GLSL shaders, and Framer Motion animations.',
    learningObjectives: [
      'Build immersive 3D particle systems and customized shaders',
      'Optimize WebGL canvas render loops for smooth 60fps performance',
      'Create interactive scroll-driven 3D product showcases',
      'Master physics simulation and camera lighting controls'
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: WebGL Fundamentals & Scene Setup',
        lessons: [
          { id: 'm1-l1', title: '1.1 Introduction to Three.js Meshes & Materials', duration: '22 mins', completed: true },
          { id: 'm1-l2', title: '1.2 Custom Vertex & Fragment Shaders', duration: '40 mins', completed: false }
        ]
      }
    ],
    testimonials: []
  },
  {
    id: 'course-4',
    title: 'Cloud Native Microservices with Kubernetes',
    category: 'DevOps & Cloud',
    level: 'Advanced',
    rating: 4.92,
    reviewsCount: 275,
    enrolled: '5,600',
    duration: '14 Weeks',
    price: 219,
    originalPrice: 329,
    instructor: 'Marcus Vance',
    instructorTitle: 'Cloud Architect & DevOps',
    instructorAvatar: candidateSilverImg,
    banner: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=800',
    description: 'Design zero-downtime microservice clusters with Docker, Kubernetes, Helm, Istio Service Mesh, Prometheus, and Grafana.',
    learningObjectives: [
      'Containerize enterprise polyglot microservices',
      'Configure auto-scaling, ingress controllers, and TLS security',
      'Implement GitOps pipelines with ArgoCD',
      'Set up full telemetry, distributed tracing, and automated rollbacks'
    ],
    curriculum: [
      {
        moduleTitle: 'Module 1: Kubernetes Cluster Architecture',
        lessons: [
          { id: 'm1-l1', title: '1.1 Control Plane vs Worker Nodes', duration: '25 mins', completed: false }
        ]
      }
    ],
    testimonials: []
  },
  {
    id: 'course-5',
    title: 'Data Science & Big Data Engineering with Spark',
    category: 'Data Science',
    level: 'Intermediate',
    rating: 4.86,
    reviewsCount: 140,
    enrolled: '2,890',
    duration: '10 Weeks',
    price: 159,
    originalPrice: 249,
    instructor: 'Leo Thorne',
    instructorTitle: 'Data Science Lead',
    instructorAvatar: candidateBronzeImg,
    banner: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    description: 'Process petabyte-scale streaming data pipelines using Apache Spark, Databricks, Python Pandas, and Delta Lake.',
    learningObjectives: [
      'Build real-time ETL data pipelines',
      'Optimize PySpark DataFrame operations and memory allocation',
      'Implement statistical data modeling & machine learning pipelines'
    ],
    curriculum: [],
    testimonials: []
  },
  {
    id: 'course-6',
    title: 'Ethical Hacking & Cyber Threat Intelligence',
    category: 'Cybersecurity',
    level: 'All Levels',
    rating: 4.91,
    reviewsCount: 310,
    enrolled: '4,100',
    duration: '12 Weeks',
    price: 179,
    originalPrice: 269,
    instructor: 'Viswa Ravi',
    instructorTitle: 'Cybersecurity Lead Lead',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    banner: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
    description: 'Penetration testing, web application vulnerability assessment, zero-day threat analysis, and SOC operations.',
    learningObjectives: [
      'Identify and patch OWASP Top 10 web vulnerabilities',
      'Perform network reconnaissance and wireless pentesting',
      'Configure SIEM dashboards and intrusion detection rules'
    ],
    curriculum: [],
    testimonials: []
  },
  {
    id: 'course-7',
    title: 'Autonomous AI Agents & Multi-Agent Swarms',
    category: 'Artificial Intelligence',
    level: 'Advanced',
    rating: 4.97,
    reviewsCount: 198,
    enrolled: '3,400',
    duration: '8 Weeks',
    price: 249,
    originalPrice: 349,
    instructor: 'Dr. David Reynolds',
    instructorTitle: 'AI & ML Lead',
    instructorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    banner: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800',
    description: 'Construct self-correcting agentic swarms using CrewAI, AutoGen, and LangGraph with external API execution capabilities.',
    learningObjectives: [
      'Design goal-oriented multi-agent collaboration topologies',
      'Implement tool calling, human-in-the-loop validation, and memory trees'
    ],
    curriculum: [],
    testimonials: []
  },
  {
    id: 'course-8',
    title: 'Design Systems & Figma Component Engineering',
    category: 'UI/UX Design',
    level: 'Beginner',
    rating: 4.89,
    reviewsCount: 215,
    enrolled: '6,200',
    duration: '6 Weeks',
    price: 99,
    originalPrice: 159,
    instructor: 'Aneeta Manuel',
    instructorTitle: 'UI/UX Lead',
    instructorAvatar: tutorAneetaImg,
    banner: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800',
    description: 'Design scalable, accessible design tokens, component variants, auto-layout 5.0 systems, and interactive prototypes.',
    learningObjectives: [
      'Create unified token hierarchies across dark & light modes',
      'Automate Figma-to-Code component sync pipelines'
    ],
    curriculum: [],
    testimonials: []
  }
];

export const mockCertificates = [
  {
    id: 'cert-101',
    courseTitle: 'Full Stack React 19 & Next.js Masterclass',
    issueDate: 'July 14, 2026',
    credentialId: 'XCL-8849-2026',
    grade: '98% (Distinction)',
    instructor: 'Sarah Jenkins',
    badgeColor: 'from-purple-500 to-indigo-600'
  },
  {
    id: 'cert-102',
    courseTitle: 'Interactive 3D WebGL & Motion Graphics',
    issueDate: 'May 28, 2026',
    credentialId: 'XCL-7210-2026',
    grade: '96% (Distinction)',
    instructor: 'Aneeta Manuel',
    badgeColor: 'from-amber-400 to-yellow-600'
  }
];

export const communityThreads = [
  {
    id: 'th-1',
    author: 'Alex Richard',
    authorRole: 'Learner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    title: 'How do you handle state re-hydration in Next.js Server Components with React 19?',
    channel: 'Web Development',
    content: 'I am building a live dashboard and noticed hydration mismatches when fetching initial state in Server Actions vs Client context. What is the recommended strategy?',
    upvotes: 24,
    answersCount: 3,
    timeAgo: '2 hours ago',
    resolved: true,
    answers: [
      {
        id: 'ans-1',
        author: 'Sarah Jenkins',
        authorTitle: 'Tutor / Instructor',
        isDignitary: true,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
        content: 'Use `useActionState` paired with `useOptimistic`! Ensure that initial state is passed strictly as primitive JSON from the server component wrapper before passing it down to interactive client components.',
        upvotes: 18,
        timeAgo: '1 hour ago'
      },
      {
        id: 'ans-1b',
        author: 'Elena Rostova',
        authorTitle: 'Full Stack Engineer',
        isDignitary: false,
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
        content: 'Also make sure you wrap dynamic date/time outputs or window references in a `useEffect` or `suppressHydrationWarning` tag if server clock differs from browser clock.',
        upvotes: 9,
        timeAgo: '45 mins ago'
      },
      {
        id: 'ans-1c',
        author: 'Marcus Vance',
        authorTitle: 'Peer Learner',
        isDignitary: false,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        content: 'Thanks Sarah! That fixed my dashboard flickering issue completely.',
        upvotes: 4,
        timeAgo: '20 mins ago'
      }
    ]
  },
  {
    id: 'th-2',
    author: 'Sofia Chen',
    authorRole: 'Top Candidate #1',
    avatar: candidateGoldImg,
    title: 'Optimal vector index settings for 10M+ embeddings in Pinecone RAG pipelines?',
    channel: 'Artificial Intelligence',
    content: 'When scaling to 10M vectors, HNSW M value = 16 vs 32 shows noticeable latency trade-offs. Has anyone benchmarked dot-product vs cosine similarity in hybrid search?',
    upvotes: 42,
    answersCount: 3,
    timeAgo: '4 hours ago',
    resolved: true,
    answers: [
      {
        id: 'ans-2',
        author: 'Dr. David Reynolds',
        authorTitle: 'Lead AI Tutor',
        isDignitary: true,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
        content: 'For normalized embeddings, dot-product offers ~15% speedups over Cosine similarity because distance calculation skips square roots.',
        upvotes: 31,
        timeAgo: '3 hours ago'
      },
      {
        id: 'ans-2b',
        author: 'Liam O\'Connor',
        authorTitle: 'AI Research Assistant',
        isDignitary: false,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
        content: 'We set `ef_construction = 128` with `M = 16` for our 12M text-embedding-3-large vectors. Query latency stayed under 45ms at 95th percentile.',
        upvotes: 14,
        timeAgo: '2 hours ago'
      },
      {
        id: 'ans-2c',
        author: 'Priya Sharma',
        authorTitle: 'ML Engineer',
        isDignitary: false,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        content: 'Combining dot-product with BM25 sparse vectors via Reciprocal Rank Fusion (RRF) yielded our best precision@10 scores!',
        upvotes: 8,
        timeAgo: '1 hour ago'
      }
    ]
  },
  {
    id: 'th-3',
    author: 'Adharsh V',
    authorRole: 'Learner',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    title: 'Best approach to mock Net Banking UPI payloads during sandbox development?',
    channel: 'General Q&A',
    content: 'We are creating custom checkout workflows for our capstone project. How can we abstract gateway callbacks gracefully?',
    upvotes: 12,
    answersCount: 2,
    timeAgo: '1 day ago',
    resolved: true,
    answers: [
      {
        id: 'ans-3a',
        author: 'Viswa Ravi',
        authorTitle: 'Cybersecurity & Payments Lead',
        isDignitary: true,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
        content: 'Implement a simulated stateful hook or backend mock server that responds with mock transaction reference tokens (`TXN-9981-SUCCESS`) after a 1.5 second delay.',
        upvotes: 11,
        timeAgo: '18 hours ago'
      },
      {
        id: 'ans-3b',
        author: 'Alex Richard',
        authorTitle: 'Learner',
        isDignitary: false,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        content: 'We used a modal state step engine with instant feedback toasts to test both success and refund flows!',
        upvotes: 6,
        timeAgo: '12 hours ago'
      }
    ]
  }
];

export const tutorAnalytics = {
  totalRevenue: 38450,
  monthlyRevenue: 9240,
  activeStudents: 12450,
  totalCourses: 4,
  averageRating: 4.92,
  aiInsights: [
    {
      type: 'success',
      title: 'High Engagement Rate in Module 2',
      description: '94% of enrolled students completed "RAG Vector Database Engineering" without dropping off. High rating correlation!'
    },
    {
      type: 'warning',
      title: 'Drop-off Notice in Lesson 3.2',
      description: 'AI detected a 18% pause rate on "GLSL Shader Compilation". Consider adding a downloadable cheat sheet or code sandbox link.'
    },
    {
      type: 'recommendation',
      title: 'High Search Demand for "Agentic AI Swarms"',
      description: 'Learner search logs show +140% spike in search query "Auto Agent Workflows". Adding a bonus mini-lesson could boost new enrollments by ~22%.'
    }
  ],
  recentStudents: [
    { id: 'st-1', name: 'Sofia Chen', course: 'Generative AI & LLM Systems Design', progress: '85%', date: 'Today' },
    { id: 'st-2', name: 'Alex Richard', course: 'Full Stack React 19 Masterclass', progress: '62%', date: 'Yesterday' },
    { id: 'st-3', name: 'Marcus Vance', course: 'Cloud Native Microservices', progress: '90%', date: '2 days ago' },
    { id: 'st-4', name: 'Viswa Ravi', course: 'Ethical Hacking & Threat Intel', progress: '40%', date: '3 days ago' }
  ]
};

export const bankNetBankingProviders = [
  { id: 'hdfc', name: 'HDFC Bank', logo: '🏦', speed: 'Instant Processing' },
  { id: 'sbi', name: 'State Bank of India (SBI)', logo: '🏛️', speed: 'Instant Processing' },
  { id: 'icici', name: 'ICICI Bank', logo: '💳', speed: 'Instant Processing' },
  { id: 'axis', name: 'Axis Bank', logo: '🏧', speed: 'Instant Processing' },
  { id: 'kotak', name: 'Kotak Mahindra Bank', logo: '🏦', speed: 'Instant Processing' },
  { id: 'other', name: 'Other Bank / All Netbanking Gateways', logo: '🌐', speed: 'Standard Verification' }
];
