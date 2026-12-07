export const skills = [
  // Frontend
  { id: 1, name: "React", category: "FRONTEND", proficiency: 80, icon: "react", yearsExperience: 1 },
  // { id: 2, name: "TypeScript", category: "FRONTEND", proficiency: 90, icon: "typescript", yearsExperience: 3 },
  // { id: 3, name: "Next.js", category: "FRONTEND", proficiency: 88, icon: "nextjs", yearsExperience: 2 },
  { id: 4, name: "Vue.js", category: "FRONTEND", proficiency: 90, icon: "vue", yearsExperience: 7 },
  { id: 5, name: "Tailwind CSS", category: "FRONTEND", proficiency: 95, icon: "tailwind", yearsExperience: 3 },
  { id: 6, name: "HTML/CSS", category: "FRONTEND", proficiency: 98, icon: "html", yearsExperience: 5 },
  { id: 7, name: "JavaScript (ES6+)", category: "FRONTEND", proficiency: 96, icon: "javascript", yearsExperience: 5 },
  { id: 8, name: "Redux / Zustand", category: "FRONTEND", proficiency: 85, icon: "redux", yearsExperience: 1 },
  // { id: 9, name: "React Query / TanStack Query", category: "FRONTEND", proficiency: 80, icon: "reactquery", yearsExperience: 1 },
  { id: 10, name: "Framer Motion", category: "FRONTEND", proficiency: 80, icon: "framermotion", yearsExperience: 1 },
  { id: 11, name: "Storybook", category: "FRONTEND", proficiency: 75, icon: "storybook", yearsExperience: 1 },
  { id: 12, name: "Testing (Jest, Unit)", category: "FRONTEND", proficiency: 80, icon: "testing", yearsExperience: 2 },
  
  // Backend
  { id: 13, name: "Node.js", category: "BACKEND", proficiency: 75, icon: "nodejs", yearsExperience: 1 },
  { id: 14, name: "Express.js", category: "BACKEND", proficiency: 75, icon: "express", yearsExperience: 1 },
  { id: 18, name: "REST APIs", category: "BACKEND", proficiency: 80, icon: "api", yearsExperience: 1 },
  // { id: 15, name: "NestJS", category: "BACKEND", proficiency: 75, icon: "nestjs", yearsExperience: 1 },
  // { id: 16, name: "Python", category: "BACKEND", proficiency: 70, icon: "python", yearsExperience: 1 },
  // { id: 17, name: "GraphQL", category: "BACKEND", proficiency: 78, icon: "graphql", yearsExperience: 1 },
  // { id: 19, name: "Authentication (JWT, OAuth)", category: "BACKEND", proficiency: 88, icon: "auth", yearsExperience: 3 },
  
  // Database
  // { id: 20, name: "PostgreSQL", category: "DATABASE", proficiency: 90, icon: "postgresql", yearsExperience: 3 },
  // { id: 21, name: "MongoDB", category: "DATABASE", proficiency: 82, icon: "mongodb", yearsExperience: 2 },
  // { id: 22, name: "Redis", category: "DATABASE", proficiency: 80, icon: "redis", yearsExperience: 2 },
  // { id: 23, name: "Prisma ORM", category: "DATABASE", proficiency: 88, icon: "prisma", yearsExperience: 2 },
  // { id: 24, name: "TypeORM", category: "DATABASE", proficiency: 75, icon: "typeorm", yearsExperience: 1 },
  
  // DevOps & Tools
  // { id: 25, name: "Docker", category: "DEVOPS", proficiency: 85, icon: "docker", yearsExperience: 2 },
  // { id: 26, name: "Kubernetes", category: "DEVOPS", proficiency: 70, icon: "kubernetes", yearsExperience: 1 },
  // { id: 27, name: "AWS", category: "DEVOPS", proficiency: 78, icon: "aws", yearsExperience: 2 },
  // { id: 28, name: "Vercel / Netlify", category: "DEVOPS", proficiency: 90, icon: "vercel", yearsExperience: 3 },
  // { id: 29, name: "CI/CD (GitHub Actions, GitLab CI)", category: "DEVOPS", proficiency: 85, icon: "cicd", yearsExperience: 2 },
  // { id: 30, name: "Linux / Bash", category: "DEVOPS", proficiency: 80, icon: "linux", yearsExperience: 3 },
  
  // Tools
  { id: 31, name: "Git / GitHub", category: "TOOLS", proficiency: 95, icon: "git", yearsExperience: 5 },
  { id: 32, name: "VS Code", category: "TOOLS", proficiency: 98, icon: "vscode", yearsExperience: 5 },
  { id: 34, name: "Postman", category: "TOOLS", proficiency: 90, icon: "postman", yearsExperience: 3 },
  { id: 35, name: "Chrome DevTools", category: "TOOLS", proficiency: 92, icon: "devtools", yearsExperience: 4 },
  // { id: 33, name: "Figma", category: "TOOLS", proficiency: 75, icon: "figma", yearsExperience: 2 },
  
  // Soft Skills
  { id: 36, name: "Problem Solving", category: "SOFT_SKILLS", proficiency: 85, icon: "problemsolving", yearsExperience: 5 },
  { id: 37, name: "Communication", category: "SOFT_SKILLS", proficiency: 90, icon: "communication", yearsExperience: 5 },
  { id: 38, name: "Team Leadership", category: "SOFT_SKILLS", proficiency: 85, icon: "leadership", yearsExperience: 3 },
  { id: 39, name: "Mentoring", category: "SOFT_SKILLS", proficiency: 88, icon: "mentoring", yearsExperience: 1 },
  { id: 40, name: "Technical Writing", category: "SOFT_SKILLS", proficiency: 80, icon: "writing", yearsExperience: 2 },
];

export const skillCategories = [
  "FRONTEND",
  "BACKEND", 
  // "DATABASE",
  // "DEVOPS",
  "TOOLS",
  "SOFT_SKILLS"
];

export const categoryLabels = {
  FRONTEND: "Frontend",
  BACKEND: "Backend",
  // DATABASE: "Database",
  // DEVOPS: "DevOps & Cloud",
  TOOLS: "Tools",
  SOFT_SKILLS: "Soft Skills",
};

export const categoryIcons = {
  FRONTEND: "layout",
  BACKEND: "server",
  // DATABASE: "database",
  // DEVOPS: "cloud",
  TOOLS: "tool",
  SOFT_SKILLS: "users",
};

export function getSkillsByCategory(category) {
  return skills.filter(skill => skill.category === category);
}

export function getTopSkills(limit = 10) {
  return [...skills].sort((a, b) => b.proficiency - a.proficiency).slice(0, limit);
}
