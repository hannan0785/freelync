export const categories = ['Design', 'Writing', 'Dev', 'Marketing', 'Video', 'AI'];

export const users = [
  {
    id: 'u1',
    name: 'Hannan Rafique',
    email: 'hannan@example.com',
    role: 'freelancer',
    title: 'Mobile App Developer',
    avatar: 'HR',
    bio: 'React Native developer who builds clean mobile apps and useful dashboards.',
    avgRating: 4.9,
    completedJobs: 29,
    portfolio: ['Food delivery app UI', 'Parking slot app', 'AI skin checker UI'],
    reviews: [
      { id: 'r1', text: 'Very fast and professional work.', rating: 5, by: 'Sara' },
      { id: 'r2', text: 'Clean interface and good communication.', rating: 5, by: 'Ahmed' }
    ]
  },
  {
    id: 'u2',
    name: 'Ali Khan',
    email: 'ali@example.com',
    role: 'freelancer',
    title: 'UI Designer',
    avatar: 'AK',
    bio: 'Designer for startup apps, dashboards, and brand systems.',
    avgRating: 4.8,
    completedJobs: 45,
    portfolio: ['Logo design pack', 'Portfolio website', 'Fitness app UI'],
    reviews: [
      { id: 'r3', text: 'Beautiful design and easy handoff.', rating: 5, by: 'Client' }
    ]
  },
  {
    id: 'u3',
    name: 'Sara Malik',
    email: 'sara@example.com',
    role: 'client',
    title: 'Startup Founder',
    avatar: 'SM',
    bio: 'I hire freelancers for mobile apps, branding, and marketing.',
    avgRating: 4.7,
    completedJobs: 13,
    portfolio: [],
    reviews: []
  }
];

export const initialJobs = [
  {
    id: 'j1',
    clientId: 'u3',
    title: 'Logo Design Needed',
    description: 'Need a clean modern logo for a mobile-first freelance marketplace. The logo should be simple, professional, and usable on app icons and splash screens.',
    budget: 20,
    deadline: '3 Days',
    category: 'Design',
    status: 'open',
    createdAt: '2026-06-03'
  },
  {
    id: 'j2',
    clientId: 'u3',
    title: 'React Native Home Screen',
    description: 'Build a mobile home screen with search, categories, job cards, top freelancers, and persistent bottom navigation. Need clean reusable components.',
    budget: 80,
    deadline: '5 Days',
    category: 'Dev',
    status: 'open',
    createdAt: '2026-06-03'
  },
  {
    id: 'j3',
    clientId: 'u3',
    title: 'Write App Store Description',
    description: 'Write a polished app store description for a freelance marketplace app. Include short intro, feature list, and call to action.',
    budget: 35,
    deadline: '2 Days',
    category: 'Writing',
    status: 'open',
    createdAt: '2026-06-04'
  }
];

export const initialProposals = [
  {
    id: 'p1',
    jobId: 'j1',
    freelancerId: 'u2',
    bidAmount: 25,
    deliveryTime: '2 days',
    coverLetter: 'I can create 3 logo concepts and deliver editable source files.',
    status: 'pending',
    createdAt: '2026-06-04'
  }
];

export const initialMessages = [
  {
    id: 'm1',
    senderId: 'u3',
    receiverId: 'u1',
    jobId: 'j2',
    content: 'Hi, can you build the home screen by this weekend?',
    read: true,
    createdAt: '10:20 AM'
  },
  {
    id: 'm2',
    senderId: 'u1',
    receiverId: 'u3',
    jobId: 'j2',
    content: 'Yes, I can make a clean Expo version with dummy data first.',
    read: true,
    createdAt: '10:22 AM'
  }
];
