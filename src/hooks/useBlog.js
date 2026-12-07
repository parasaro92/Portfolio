import { useState, useMemo, useCallback } from 'react';
import { 
  blogPosts, 
  tags, 
  getPostBySlug, 
  getPostsByTag, 
  getFeaturedPosts, 
  getAllTags 
} from '../data/blog';

export function useBlog() {
  const [selectedTag, setSelectedTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allTags = useMemo(() => getAllTags(), []);

  const filteredPosts = useMemo(() => {
    let posts = blogPosts;
    
    if (selectedTag) {
      posts = getPostsByTag(selectedTag);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      posts = posts.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    return posts.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  }, [selectedTag, searchQuery]);

  const featuredPosts = useMemo(() => getFeaturedPosts(), []);
  const latestPost = useMemo(() => filteredPosts[0] || null, [filteredPosts]);

  const getPost = useCallback((slug) => getPostBySlug(slug), []);

  const clearFilters = useCallback(() => {
    setSelectedTag(null);
    setSearchQuery('');
  }, []);

  return {
    posts: filteredPosts,
    allPosts: blogPosts,
    featuredPosts,
    latestPost,
    allTags,
    selectedTag,
    setSelectedTag,
    searchQuery,
    setSearchQuery,
    getPost,
    clearFilters,
    totalCount: blogPosts.length,
    filteredCount: filteredPosts.length,
  };
}
