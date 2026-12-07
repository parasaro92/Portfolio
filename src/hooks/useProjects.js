import { useState, useMemo, useCallback } from 'react';
import { projects, categories, categoryLabels } from '../data/projects';

export function useProjects() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState([]);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const allTechStack = useMemo(() => {
    const tech = new Set();
    projects.forEach(p => p.techStack.forEach(t => tech.add(t)));
    return Array.from(tech).sort();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = selectedCategory === 'ALL' || project.category === selectedCategory;
      const matchesFeatured = !showFeaturedOnly || project.featured;
      const matchesSearch = searchQuery === '' || 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesTech = selectedTech.length === 0 || 
        selectedTech.every(t => project.techStack.includes(t));
      
      return matchesCategory && matchesFeatured && matchesSearch && matchesTech;
    });
  }, [selectedCategory, searchQuery, selectedTech, showFeaturedOnly]);

  const featuredProjects = useMemo(() => 
    projects.filter(p => p.featured), []);

  const getProjectById = useCallback((id) => 
    projects.find(p => p.id === id), []);

  const toggleTechFilter = useCallback((tech) => {
    setSelectedTech(prev => 
      prev.includes(tech) 
        ? prev.filter(t => t !== tech) 
        : [...prev, tech]
    );
  }, []);

  const clearFilters = useCallback(() => {
    setSelectedCategory('ALL');
    setSearchQuery('');
    setSelectedTech([]);
    setShowFeaturedOnly(false);
  }, []);

  return {
    projects: filteredProjects,
    allProjects: projects,
    featuredProjects,
    categories,
    categoryLabels,
    allTechStack,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    selectedTech,
    toggleTechFilter,
    showFeaturedOnly,
    setShowFeaturedOnly,
    getProjectById,
    clearFilters,
    totalCount: projects.length,
    filteredCount: filteredProjects.length,
  };
}
