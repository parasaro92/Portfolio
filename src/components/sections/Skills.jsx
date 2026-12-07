import React from 'react';
import { motion } from 'framer-motion';
import { useSkills } from '../../hooks/useSkills';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/helpers';
import { Layout, Server, Database, Cloud, ToolCase, Users } from 'lucide-react';

const categoryIconMap = {
  FRONTEND: Layout,
  BACKEND: Server,
  DATABASE: Database,
  DEVOPS: Cloud,
  TOOLS: ToolCase,
  SOFT_SKILLS: Users,
};

export function Skills() {
  const { allCategories, topSkills, totalCount } = useSkills();

  return (
    <section id="skills" className="section-padding bg-gray-50 dark:bg-gray-950" aria-labelledby="skills-title">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 id="skills-title" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Technologies and tools I work with regularly. Always expanding my toolkit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 text-center">Top Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {topSkills.map((skill, index) => (
              <motion.span
                key={skill.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Badge 
                  variant="outline" 
                  className="px-4 py-2 text-base gap-2 hover:border-primary/50 hover:text-primary dark:hover:text-primary-light transition-colors cursor-default"
                >
                  <span className="font-mono text-sm">{skill.name}</span>
                  <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-primary w-8 text-right">{skill.proficiency}%</span>
                </Badge>
              </motion.span>
            ))}
          </div>
        </motion.div>

        <div className="space-y-12">
          {allCategories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary">
                  {React.createElement(categoryIconMap[category.id], { className: "w-6 h-6", "aria-hidden": "true" })}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{category.label}</h3>
                <span className="text-sm text-gray-500 dark:text-gray-400 ml-auto">{category.skills.length} skills</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: skillIndex * 0.05 }}
                  >
                    <Card className="p-5 hover:border-primary/50 transition-colors group">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                            <span className="font-mono text-sm font-medium">{skill.name.charAt(0)}</span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">{skill.name}</h4>
                            {skill.yearsExperience && (
                              <p className="text-xs text-gray-500 dark:text-gray-400">{skill.yearsExperience} year{skill.yearsExperience !== 1 ? 's' : ''} exp.</p>
                            )}
                          </div>
                        </div>
                        <Badge 
                          variant={skill.proficiency >= 80 ? 'success' : skill.proficiency >= 75 ? 'primary' : 'default'}
                          size="sm"
                        >
                          {skill.proficiency}%
                        </Badge>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                          className="h-full bg-primary rounded-full group-hover:opacity-80 transition-opacity"
                          style={{ width: `${skill.proficiency}%` }}
                        />
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <Card variant="outlined" className="max-w-2xl mx-auto p-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Looking for a specific skill?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              I&apos;m always learning new technologies. If you don&apos;t see what you're looking for, 
              chances are I've worked with it or can pick it up quickly.
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-medium transition-colors">
              Let&apos;s discuss your project
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
