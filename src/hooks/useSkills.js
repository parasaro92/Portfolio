import { useMemo } from 'react';
import { skills, skillCategories, categoryLabels, categoryIcons, getSkillsByCategory, getTopSkills } from '../data/skills';

export function useSkills() {
  const categorizedSkills = useMemo(() => {
    const categorized = {};
    skillCategories.forEach(category => {
      categorized[category] = getSkillsByCategory(category);
    });
    return categorized;
  }, []);

  const topSkills = useMemo(() => getTopSkills(10), []);
  
  const allCategories = useMemo(() => 
    skillCategories.map(cat => ({
      id: cat,
      label: categoryLabels[cat],
      icon: categoryIcons[cat],
      skills: getSkillsByCategory(cat),
    })), []);

  const getSkillById = (id) => skills.find(s => s.id === id);

  return {
    skills,
    categorizedSkills,
    topSkills,
    allCategories,
    skillCategories,
    categoryLabels,
    categoryIcons,
    getSkillById,
    totalCount: skills.length,
  };
}
