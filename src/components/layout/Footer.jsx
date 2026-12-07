import { Link } from 'react-router-dom';
import { Globe, Briefcase, MessageCircle, Camera, Video, Mail, Heart, Code, GlobeCheck } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { cn } from '../../utils/helpers';
import resume from '/Paras_Arora_Resume.pdf';

const footerLinks = {
  navigate: [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    // { href: '#blog', label: 'Blog' },
    { href: '#contact', label: 'Contact' },
  ],
  resources: [
    { href: resume, icon: Code, label: 'Resume', external: true },
    { href: 'https://github.com/parasaro92', icon: Globe, label: 'GitHub', external: true },
    { href: 'https://linkedin.com/in/parasaro92', icon: Briefcase, label: 'LinkedIn', external: true },
    // { href: 'https://twitter.com/parasaro92', icon: MessageCircle, label: 'Twitter', external: true },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/cookies', label: 'Cookie Policy' },
  ],
};

const socialLinks = [
  { href: portfolio.socialLinks.github, icon: Globe, label: 'GitHub' },
  { href: portfolio.socialLinks.linkedin, icon: Briefcase, label: 'LinkedIn' },
  { href: portfolio.socialLinks.website, icon: GlobeCheck, label: 'Website' },
  // { href: portfolio.socialLinks.instagram, icon: Camera, label: 'Instagram' },
  // { href: portfolio.socialLinks.twitter, icon: MessageCircle, label: 'Twitter' },
  // { href: portfolio.socialLinks.youtube, icon: Video, label: 'YouTube' },
  // { href: `mailto:${portfolio.email}`, icon: Mail, label: 'Email' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800" role="contentinfo">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <Link to="/" className="text-xl font-bold text-gray-900 dark:text-white mb-4 block">
              PA
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
              Full-stack developer passionate about building scalable web applications. 
              Sharing knowledge through code and writing.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={cn(
                    'p-2 rounded-lg text-gray-400 hover:text-primary dark:hover:text-primary-light',
                    'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700',
                    'transition-colors transition-transform duration-200'
                  )}
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Navigate</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.navigate.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Resources</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light transition-colors flex items-center gap-2"
                  >
                    {link.label}
                    {link.external && <link.icon className="w-3.5 h-3.5" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Legal</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © {currentYear} {portfolio.name}. {portfolio.title}.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-red-500" aria-hidden="true" />
                Built with React & Tailwind
              </span>
              <span className="flex items-center gap-1.5">
                <Code className="w-4 h-4" aria-hidden="true" />
                Open Source
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
