import { motion } from 'framer-motion';
import { Download, Award, Users, Coffee, Code, Globe, CheckCircle } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { cn } from '../../utils/helpers';

const stats = [
  { icon: Award, label: 'Projects Completed', value: portfolio.stats.projectsCompleted, suffix: '+' },
  { icon: Code, label: 'Years Experience', value: portfolio.stats.yearsExperience, suffix: '+' },
  { icon: Users, label: 'Happy Clients', value: portfolio.stats.clientsHappy, suffix: '+' },
  { icon: Coffee, label: 'Cups of Coffee', value: portfolio.stats.cupsOfCoffee, suffix: '+' },
];

const highlights = [
  { icon: Globe, title: 'Global Experience', desc: 'Worked with clients across 3 continents' },
  { icon: Code, title: 'Clean Code Advocate', desc: 'Test-driven development & best practices' },
  { icon: Users, title: 'Team Player', desc: 'Led cross-functional teams of 5+ developers' },
  { icon: Award, title: 'Continuous Learner', desc: 'Always exploring new technologies' },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-950" aria-labelledby="about-title">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 id="about-title" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            {portfolio.bio}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          role="list"
          aria-label="Statistics"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-soft dark:shadow-soft-dark"
              role="listitem"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary mb-4">
                <stat.icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                {stat.value}<span className="text-xl font-normal text-gray-500">{stat.suffix}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">What I Do</h3>
            <div className="space-y-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 p-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary/50 transition-colors"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary">
                    <item.icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Quick Facts</h3>
              <dl className="space-y-5">
                {[
                  { term: 'Location', value: portfolio.location },
                  { term: 'Email', value: portfolio.email },
                  { term: 'Availability', value: 'Open to opportunities' },
                  { term: 'Preferred Stack', value: 'React, VueJS, JavaScript, PostgreSQL' },
                  { term: 'Languages', value: 'English (Fluent), Hindi (Native)' },
                ].map((item, index) => (
                  <div key={item.term} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{item.term}</dt>
                    <dd className="text-sm text-gray-900 dark:text-white text-right sm:text-left">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row gap-3">
                <Button 
                  className="flex-1" 
                  onClick={() => window.open(portfolio.resumeUrl, '_blank')}
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Resume
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                  Hire Me
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">Core Values</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: CheckCircle, title: 'Quality First', desc: 'Writing maintainable, tested, and documented code that stands the test of time.' },
              { icon: Users, title: 'Collaboration', desc: 'Believing in the power of teamwork, code reviews, and knowledge sharing.' },
              { icon: Award, title: 'Growth Mindset', desc: 'Continuously learning, adapting, and improving with every project.' },
            ].map((value, index) => (
              <Card key={value.title} className="text-center p-8 hover:border-primary/50 transition-colors">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary mb-4 mx-auto">
                  <value.icon className="w-8 h-8" aria-hidden="true" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{value.title}</h4>
                <p className="text-gray-600 dark:text-gray-400">{value.desc}</p>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
