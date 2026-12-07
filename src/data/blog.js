export const blogPosts = [
  {
    id: 1,
    title: "Building Scalable React Applications: Architecture Patterns That Work",
    slug: "building-scalable-react-applications",
    excerpt: "Learn the architectural patterns and best practices for building React applications that scale. From folder structure to state management, discover what works in production.",
    content: `# Building Scalable React Applications: Architecture Patterns That Work

React has become the go-to library for building user interfaces, but as applications grow, maintaining clean architecture becomes challenging. In this post, I'll share patterns that have worked well in production applications.

## Folder Structure

A well-organized folder structure is the foundation of a maintainable codebase:

\`\`\`
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base components (Button, Input, etc.)
│   ├── layout/         # Layout components (Header, Footer)
│   └── forms/          # Form-specific components
├── features/           # Feature-specific modules
│   ├── auth/
│   ├── dashboard/
│   └── settings/
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── services/           # API services
├── store/              # Global state (if using Redux/Zustand)
├── types/              # TypeScript types
└── constants/          # Application constants
\`\`\`

## State Management Strategy

Choose the right tool for the job:

- **Local state** (useState/useReducer): Component-specific UI state
- **Server state** (React Query/TanStack Query): Data fetching, caching, synchronization
- **Global client state** (Zustand/Redux): Cross-component UI state (theme, user preferences)
- **URL state** (React Router search params): Filter, sort, pagination state

## Component Composition Patterns

### Compound Components

\`\`\`jsx
// Parent manages state, children render UI
<Tabs defaultIndex={0}>
  <Tabs.List>
    <Tabs.Trigger index={0}>Tab 1</Tabs.Trigger>
    <Tabs.Trigger index={1}>Tab 2</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content index={0}>Content 1</Tabs.Content>
  <Tabs.Content index={1}>Content 2</Tabs.Content>
</Tabs>
\`\`\`

### Render Props / Slots

\`\`\`jsx
<DataTable
  data={users}
  renderRow={(user) => (
    <UserRow user={user} onEdit={handleEdit} />
  )}
/>
\`\`\`

## Performance Optimization

1. **Memoize expensive computations** with \`useMemo\`
2. **Prevent unnecessary re-renders** with \`React.memo\` and \`useCallback\`
3. **Code-split with React.lazy** and \`Suspense\`
4. **Virtualize long lists** with \`react-window\` or \`@tanstack/react-virtual\`

## Testing Strategy

- **Unit tests**: Pure functions, custom hooks, utilities
- **Integration tests**: Component interactions, user flows
- **E2E tests**: Critical user journeys (Cypress/Playwright)

## Conclusion

Scalable React architecture isn't about following rigid rules—it's about making intentional decisions that reduce cognitive load and enable team velocity. Start simple, refactor when patterns emerge, and always optimize for change.`,
    coverImage: "/blog/react-architecture.jpg",
    tags: ["React", "Architecture", "JavaScript", "Frontend", "Best Practices"],
    publishedAt: "2024-01-15",
    updatedAt: "2024-01-20",
    readTime: 8,
    featured: true,
  },
  {
    id: 2,
    title: "TypeScript Tips for React Developers",
    slug: "typescript-tips-react-developers",
    excerpt: "Level up your TypeScript skills with these practical tips for React development. From generic components to utility types, write safer and more maintainable code.",
    content: `# TypeScript Tips for React Developers

TypeScript and React are a powerful combination. Here are tips that will make your React code more type-safe and maintainable.

## 1. Type Your Props Properly

\`\`\`tsx
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

export const Button = ({ variant, size, onClick, children, disabled }: ButtonProps) => {
  // ...
};
\`\`\`

## 2. Use Generic Components

\`\`\`tsx
interface SelectProps<T> {
  options: T[];
  value: T;
  onChange: (value: T) => void;
  renderOption: (option: T) => React.ReactNode;
  getOptionValue: (option: T) => string;
  getOptionLabel: (option: T) => string;
}

export function Select<T>({ options, value, onChange, renderOption, getOptionValue, getOptionLabel }: SelectProps<T>) {
  // ...
}
\`\`\`

## 3. Leverage Utility Types

\`\`\`tsx
// Make all properties optional
type PartialUser = Partial<User>;

// Pick specific properties
type UserPreview = Pick<User, 'id' | 'name' | 'avatar'>;

// Omit properties
type UserWithoutPassword = Omit<User, 'password'>;

// Make properties required
type RequiredUser = Required<User>;

// Record type for dictionaries
type UserRoles = Record<string, 'admin' | 'user' | 'guest'>;
\`\`\`

## 4. Type Event Handlers Correctly

\`\`\`tsx
// Form events
const handleSubmit = (e) => {
  e.preventDefault();
  // ...
};

// Input changes
const handleChange = (e) => {
  setValue(e.target.value);
};

// Keyboard events
const handleKeyDown = (e) => {
  if (e.key === 'Enter') handleSubmit(e);
};
\`\`\`

## 5. Use Discriminated Unions for State

\`\`\`tsx
type LoadingState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: User[] }
  | { status: 'error'; error: Error };

function UserList() {
  const [state, setState] = useState({ status: 'idle' });
  
  switch (state.status) {
    case 'loading':
      return <Spinner />;
    case 'success':
      return <UserListView users={state.data} />;
    case 'error':
      return <ErrorMessage error={state.error} />;
    default:
      return null;
  }
}
\`\`\`

## 6. Type Custom Hooks

\`\`\`tsx
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });
  
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };
  
  return [storedValue, setValue];
}
\`\`\`

These patterns will help you write more robust React applications with TypeScript.`,
    coverImage: "/blog/typescript-react.jpg",
    tags: ["TypeScript", "React", "JavaScript", "Frontend", "Tips"],
    publishedAt: "2023-11-20",
    updatedAt: "2023-11-25",
    readTime: 6,
    featured: true,
  },
  {
    id: 3,
    title: "Getting Started with Node.js and PostgreSQL",
    slug: "getting-started-nodejs-postgresql",
    excerpt: "A comprehensive guide to building a REST API with Node.js, Express, and PostgreSQL. Covers database setup, Prisma ORM, authentication, and deployment.",
    content: `# Getting Started with Node.js and PostgreSQL

Building a robust backend with Node.js and PostgreSQL is a fundamental skill for full-stack developers. Let's walk through creating a production-ready REST API.

## Project Setup

\`\`\`bash
mkdir my-api && cd my-api
npm init -y
npm install express cors helmet morgan dotenv
npm install -D typescript @types/node @types/express tsx prisma
npx prisma init
\`\`\`

## Database Schema (Prisma)

\`\`\`prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  password  String
  posts     Post[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String?
  published Boolean  @default(false)
  authorId  String
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
\`\`\`

## Express Server with TypeScript

\`\`\`typescript
// src/index.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Health check
app.get('/health', (_, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// User routes
app.get('/api/users', async (_, res) => {
  const users = await prisma.user.findMany({
    select: { id: true, email: true, name: true, createdAt: true }
  });
  res.json(users);
});

app.post('/api/users', async (req, res) => {
  const { email, name, password } = req.body;
  // Add validation and password hashing
  const user = await prisma.user.create({
    data: { email, name, password: await hashPassword(password) }
  });
  res.status(201).json(user);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
\`\`\`

## Authentication with JWT

\`\`\`typescript
// src/middleware/auth.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};
\`\`\`

## Deployment Considerations

1. **Environment variables**: Use \`.env\` files, never commit secrets
2. **Database migrations**: Run \`npx prisma migrate deploy\` in CI/CD
3. **Process manager**: Use PM2 or Docker for production
4. **Logging**: Implement structured logging (Pino/Winston)
5. **Monitoring**: Add health checks and metrics endpoints

This foundation will serve you well for building scalable Node.js APIs with PostgreSQL.`,
    coverImage: "/blog/node-postgres.jpg",
    tags: ["Node.js", "PostgreSQL", "Backend", "Prisma", "TypeScript", "API"],
    publishedAt: "2023-09-10",
    updatedAt: "2023-09-15",
    readTime: 10,
    featured: false,
  },
  {
    id: 4,
    title: "Mastering Tailwind CSS: From Basics to Advanced Patterns",
    slug: "mastering-tailwind-css",
    excerpt: "Deep dive into Tailwind CSS utility-first approach. Learn configuration, custom utilities, responsive design patterns, and dark mode implementation.",
    content: `# Mastering Tailwind CSS: From Basics to Advanced Patterns

Tailwind CSS has revolutionized how we write styles. Let's explore patterns that make it powerful for real-world applications.

## Configuration

\`\`\`js
// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          900: '#0c4a6e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
\`\`\`

## Dark Mode

\`\`\`html
<!-- Class-based (recommended) -->
<html class="dark">
  <body class="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    <!-- Content -->
  </body>
</html>
\`\`\`

\`\`\`js
// tailwind.config.js
export default {
  darkMode: 'class',
  // ...
};
\`\`\`

## Component Patterns

### Button Variants with Class Variance Authority (CVA)

\`\`\`tsx
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef((props, ref) => {
  // ...
});
\`\`\`

## Responsive Design

\`\`\`tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
  {/* Items */}
</div>

<!-- Container queries (modern) -->
<div className="@container">
  <div className="@md:grid @md:grid-cols-2">
    {/* Responsive to container, not viewport */}
  </div>
</div>
\`\`\`

## Custom Utilities

\`\`\`css
/* src/index.css */
@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
  
  .animate-in {
    animation: animateIn 0.3s ease-out forwards;
  }
  
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
}
\`\`\`

## Performance Tips

1. **Purge unused styles** - Configure \`content\` paths correctly
2. **Use JIT mode** - Enabled by default in v3+
3. **Avoid arbitrary values** - Use theme values when possible
4. **Extract components** - Don't write utility soup in JSX

Tailwind's utility-first approach scales beautifully when you embrace its patterns.`,
    coverImage: "/blog/tailwind.jpg",
    tags: ["Tailwind CSS", "CSS", "Frontend", "Design System", "Utilities"],
    publishedAt: "2023-07-22",
    updatedAt: "2023-07-28",
    readTime: 7,
    featured: false,
  },
  {
    id: 5,
    title: "React Hooks Deep Dive: useState, useEffect, and Custom Hooks",
    slug: "react-hooks-deep-dive",
    excerpt: "Master React hooks with this comprehensive guide. Understand useState internals, useEffect cleanup, and learn to build powerful custom hooks for reusable logic.",
    content: `# React Hooks Deep Dive

Hooks are the heart of modern React. Let's dive deep into how they work and how to use them effectively.

## useState Internals

\`\`\`jsx
// Basic usage
const [count, setCount] = useState(0);

// Lazy initialization (expensive initial value)
const [data, setData] = useState(() => {
  const saved = localStorage.getItem('data');
  return saved ? JSON.parse(saved) : defaultValue;
});

// Functional updates (when new state depends on previous)
setCount(prev => prev + 1);
\`\`\`

## useEffect Deep Dive

\`\`\`jsx
// Runs after every render
useEffect(() => {
  document.title = \`Count: \${count}\`;
});

// Runs once on mount (empty deps)
useEffect(() => {
  const subscription = api.subscribe(id, handleChange);
  return () => subscription.unsubscribe(); // Cleanup
}, []);

// Runs when dependencies change
useEffect(() => {
  fetchData(userId);
}, [userId]);
\`\`\`

### Cleanup Function

The cleanup function runs:
- Before the effect runs again (when deps change)
- When component unmounts

\`\`\`jsx
useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal }).then(setData);
  return () => controller.abort(); // Cancel on unmount/dep change
}, [url]);
\`\`\`

## Custom Hooks

Custom hooks let you extract component logic into reusable functions.

### useLocalStorage

\`\`\`jsx
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}
\`\`\`

### useDebounce

\`\`\`jsx
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
\`\`\`

### useFetch

\`\`\`jsx
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then(data => {
        if (!cancelled) setData(data);
      })
      .catch(err => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
}
\`\`\`

## Rules of Hooks

1. **Only call hooks at the top level** - Not inside loops, conditions, or nested functions
2. **Only call hooks from React functions** - Components or custom hooks
3. **Hook names must start with "use"** - Enables linting and readability

## Common Pitfalls

### Stale Closures

\`\`\`jsx
// Problem: count is always 0 in the interval
useEffect(() => {
  const interval = setInterval(() => {
    console.log(count); // Always logs 0
  }, 1000);
  return () => clearInterval(interval);
}, []); // Missing count dependency!

// Fix: Include count in deps, or use functional update
useEffect(() => {
  const interval = setInterval(() => {
    setCount(c => c + 1);
  }, 1000);
  return () => clearInterval(interval);
}, []); // Works correctly
\`\`\`

### Infinite Loops

\`\`\`jsx
// Problem: Object recreated every render
useEffect(() => {
  fetchData(options); // options = { limit: 10 } - new object each render
}, [options]);

// Fix: Use primitive deps or useMemo
const options = useMemo(() => ({ limit: 10 }), []);
// Or use individual primitives
useEffect(() => { fetchData(limit); }, [limit]);
\`\`\`

Understanding hooks deeply will make you a more effective React developer.`,
    coverImage: "/blog/react-hooks.jpg",
    tags: ["React", "Hooks", "JavaScript", "Frontend", "Custom Hooks"],
    publishedAt: "2023-05-18",
    updatedAt: "2023-05-22",
    readTime: 9,
    featured: false,
  },
];

export const tags = [
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Frontend",
  "Backend",
  "API",
  "Architecture",
  "Best Practices",
  "Tips",
  "Custom Hooks",
  "Design System",
  "CSS",
];

export function getPostBySlug(slug) {
  return blogPosts.find(post => post.slug === slug);
}

export function getPostsByTag(tag) {
  return blogPosts.filter(post => post.tags.includes(tag));
}

export function getFeaturedPosts() {
  return blogPosts.filter(post => post.featured);
}

export function getAllTags() {
  return [...new Set(blogPosts.flatMap(post => post.tags))].sort();
}
