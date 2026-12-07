import netflixGptImage from '../assets/netflix-gpt.png';

export const projects = [
  {
    id: 1,
    title: "Namaste Swiggy",
    description: "A full-stack food delivery application inspired by Swiggy, built with React 19, Redux Toolkit, React Router v7, and Tailwind CSS v4. Features include restaurant listing, menu browsing, cart management, user authentication, and order tracking. Built with Vite for fast development and optimized production builds.",
    shortDescription: "Food delivery app with Redux state management and Tailwind CSS v4",
    thumbnail: "/projects/namaste-swiggy.jpg",
    images: [
      "/projects/namaste-swiggy-1.jpg",
      "/projects/namaste-swiggy-2.jpg"
    ],
    techStack: ["React 19", "Redux Toolkit", "React Router v7", "Tailwind CSS v4", "Vite", "Vitest", "ESLint"],
    category: "WEB_APP",
    liveUrl: null,
    githubUrl: "https://github.com/parasaro92/Namaste-Swiggy",
    featured: true,
    startDate: "2026-11",
    endDate: "2026-12",
    status: "COMPLETED",
  },
  {
    id: 2,
    title: "Namaste YouTube",
    description: "A YouTube clone built with React 19, Redux Toolkit for state management, React Router v7 for navigation, and Tailwind CSS v4 for styling. Features include video browsing, search functionality, sidebar navigation, video player, and responsive design. Built with Vite and includes comprehensive testing with Vitest and React Testing Library.",
    shortDescription: "YouTube clone with Redux, React Router, and Tailwind CSS v4",
    thumbnail: "/projects/namaste-youtube.jpg",
    images: [
      "/projects/namaste-youtube-1.jpg",
      "/projects/namaste-youtube-2.jpg"
    ],
    techStack: ["React 19", "Redux Toolkit", "React Router v7", "Tailwind CSS v4", "Vite", "React Testing Library", "Jest"],
    category: "WEB_APP",
    liveUrl: null,
    githubUrl: "https://github.com/parasaro92/Namaste-youtube",
    featured: true,
    startDate: "2026-11",
    endDate: "2026-12",
    status: "COMPLETED",
  },
  {
    id: 3,
    title: "Netflix GPT",
    description: "An AI-powered Netflix clone with GPT-based movie search and recommendations. Built with React 19, Redux Toolkit for state management, Firebase for authentication and backend services, and Tailwind CSS v4 for styling. Features include user authentication, movie browsing with TMDB API integration, AI-powered search using OpenAI/Gemini APIs, personalized recommendations, and responsive design. Deployed on Firebase Hosting.",
    shortDescription: "Netflix clone with AI-powered GPT search, TMDB API & Firebase backend",
    thumbnail: netflixGptImage,
    images: [netflixGptImage],
    techStack: ["React 19", "Redux Toolkit", "Firebase", "Tailwind CSS v4", "Vite", "OpenAI API", "TMDB API"],
    category: "WEB_APP",
    liveUrl: "https://netlflixgpt-8db20.web.app/",
    githubUrl: "https://github.com/parasaro92/Netlfix-GPT",
    featured: true,
    startDate: "2026-11",
    endDate: "2026-12",
    status: "COMPLETED",
  },
];

export const categories = ["ALL", "WEB_APP", "OTHER"];

export const categoryLabels = {
  ALL: "All Projects",
  WEB_APP: "Web Applications",
  // MOBILE_APP: "Mobile Apps",
  // API: "APIs & Backend",
  // LIBRARY: "Libraries & Tools",
  OTHER: "Other",
};