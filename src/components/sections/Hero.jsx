import { motion } from 'framer-motion';
import { ArrowRight, Mail, Code2, Terminal, Zap, Globe, Briefcase, MessageCircle, Video, Camera, Code } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { cn } from '../../utils/helpers';

const socialIcons = [
  { icon: Globe, href: portfolio.socialLinks.github, label: 'GitHub' },
  { icon: Briefcase, href: portfolio.socialLinks.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${portfolio.email}`, label: 'Email' },
];

const techIcons = [
  { icon: Code2, label: 'React', color: 'text-blue-500' },
  { icon: Code, label: 'VueJS', color: 'text-green-500' },
  { icon: Zap, label: 'JavaScript', color: 'text-blue-600' },
];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-dvh flex items-center justify-center overflow-hidden" aria-labelledby="hero-title">
      <div className="container-custom relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Open to opportunities & collaborations
            </div>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-6"
          >
            Hi, I&apos;m <span className="text-primary">{portfolio.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            {portfolio.title} • {portfolio.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Button size="lg" className="group" onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Projects
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Get In Touch
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 }}
            className="flex items-center justify-center gap-6"
          >
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={cn(
                  'p-3 rounded-xl transition-colors transition-transform transition-shadow duration-300',
                  'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
                  'hover:bg-primary hover:text-white dark:hover:bg-primary-dark',
                  'hover:scale-110 hover:shadow-lg'
                )}
                aria-label={label}
              >
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.5 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-400"
          >
            {techIcons.map(({ icon: Icon, label, color }) => (
              <span key={label} className={cn('flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800', color)}>
                <Icon className="w-4 h-4" />
                {label}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary/5 to-transparent rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
