import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ExternalLink, X, ChevronLeft, ChevronRight, Star, Code2, Smartphone, Server, Package } from 'lucide-react';
import { useProjects } from '../../hooks/useProjects';
import { categoryLabels } from '../../data/projects';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge, TechBadge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { Spinner } from '../ui/Spinner';
import { cn } from '../../utils/helpers';

const categoryIcons = {
  WEB_APP: Code2,
  MOBILE_APP: Smartphone,
  API: Server,
  LIBRARY: Package,
  OTHER: Code2,
};

export function Projects() {
  const {
    projects,
    featuredProjects,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    selectedTech,
    toggleTechFilter,
    showFeaturedOnly,
    setShowFeaturedOnly,
    getProjectById,
    allTechStack,
    clearFilters,
    filteredCount,
    totalCount,
  } = useProjects();

  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openProject = (id) => {
    const project = getProjectById(id);
    if (project) {
      setSelectedProject(project);
      setCurrentImageIndex(0);
    }
  };

  return (
    <section id="projects" className="section-padding" aria-labelledby="projects-title">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 id="projects-title" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            A collection of projects I&apos;ve built, showcasing various technologies and domains.
          </p>
        </motion.div>

        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Search projects"
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div className="flex flex-wrap gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showFeaturedOnly}
                  onChange={(e) => setShowFeaturedOnly(e.target.checked)}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Featured only</span>
              </label>
              {selectedTech.length > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear filters
                </Button>
              )}
            </div>
          </div>

          <div className="mb-6" role="tablist" aria-label="Project categories">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200',
                    selectedCategory === category
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                  )}
                >
                  {categoryLabels[category] || category}
                </button>
              ))}
            </div>
          </div>

          {selectedTech.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Selected tech filters">
              {selectedTech.map((tech) => (
                <Badge key={tech} variant="primary" size="sm" className="gap-1">
                  {tech}
                  <button
                    onClick={() => toggleTechFilter(tech)}
                    className="ml-1 p-0.5 rounded hover:bg-white/20"
                    aria-label={`Remove ${tech} filter`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredCount} of {totalCount} projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
              role="listitem"
            >
              <Card variant="elevated" className="h-full flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative aspect-video overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10" />
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" fetchpriority={index === 0 ? "high" : "auto"}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-primary">
                      {React.createElement(categoryIcons[project.category], { className: "w-16 h-16 opacity-50" })}
                    </div>
                  )}
                  <div className="absolute top-3 right-3 flex gap-2">
                    {project.featured && (
                      <Badge size="sm" className="gap-1 bg-black color-primary text-white dark:bg-primary dark:text-black">
                        <Star className="w-3 h-3" fill="currentColor" />
                        Featured
                      </Badge>
                    )}
                    <Badge variant="outline" size="sm">
                      {categoryLabels[project.category] || project.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 flex gap-2">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                    {project.techStack.length > 3 && (
                      <TechBadge variant="secondary">+{project.techStack.length - 3}</TechBadge>
                    )}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 flex-1 line-clamp-2">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => openProject(project.id)}
                    >
                      View Details
                    </Button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg text-gray-400 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        aria-label="View live demo"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg text-gray-400 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        aria-label="View source code"
                      >
                        <Globe className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </motion.article>
          ))}
        </div>

        {projects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <Code2 className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No projects found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Try adjusting your filters or search query</p>
            <Button onClick={clearFilters}>Clear All Filters</Button>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <Modal
            isOpen={true}
            onClose={() => setSelectedProject(null)}
            size="xl"
            closeOnOverlayClick={true}
            title={selectedProject.title}
          >
            <div className="space-y-6">
              <div className="relative aspect-video rounded-xl overflow-hidden">
                {selectedProject.images[currentImageIndex] ? (
                  <img
                    src={selectedProject.images[currentImageIndex]}
                    alt={`${selectedProject.title} - screenshot ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-primary">
                    {React.createElement(categoryIcons[selectedProject.category], { className: "w-20 h-20 opacity-50" })}
                  </div>
                )}
                {selectedProject.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex((i) => (i === 0 ? selectedProject.images.length - 1 : i - 1))}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 dark:bg-gray-900/90 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-900 shadow-lg transition-colors"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex((i) => (i === selectedProject.images.length - 1 ? 0 : i + 1))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 dark:bg-gray-900/90 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-900 shadow-lg transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {selectedProject.images.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentImageIndex(i)}
                          className={cn(
                            'w-2 h-2 rounded-full transition-colors',
                            i === currentImageIndex
                              ? 'bg-white'
                              : 'bg-white/50 hover:bg-white/75'
                          )}
                          aria-label={`Go to image ${i + 1}`}
                          aria-current={i === currentImageIndex ? 'true' : 'false'}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <TechBadge key={tech}>{tech}</TechBadge>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  {React.createElement(categoryIcons[selectedProject.category], { className: "w-5 h-5 text-primary" })}
                  <span>{categoryLabels[selectedProject.category] || selectedProject.category}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <span className="capitalize">{selectedProject.status.toLowerCase().replace('_', ' ')}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <span>{selectedProject.startDate} - {selectedProject.endDate || 'Present'}</span>
                </div>
              </div>

              <div className="prose prose-gray dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {selectedProject.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none"
                  >
                    <Button className="w-full justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </Button>
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none"
                  >
                    <Button variant="outline" className="w-full justify-center gap-2">
                      <Globe className="w-4 h-4" />
                      Source Code
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
