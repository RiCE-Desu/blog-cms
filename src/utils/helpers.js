// Generate slug dari title
export const generateSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

// Format date
export const formatDate = (dateString) => {
  const options = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return new Date(dateString).toLocaleDateString('id-ID', options);
};

// Format date untuk form input
export const formatDateForInput = (dateString) => {
  return new Date(dateString).toISOString().split('T')[0];
};

// Truncate text
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Get reading time estimate
export const getReadingTime = (content) => {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const readingTime = Math.ceil(words / wordsPerMinute);
  return `${readingTime} min read`;
};

// Capitalize first letter
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Search posts
export const searchPosts = (posts, searchTerm) => {
  if (!searchTerm) return posts;
  
  const term = searchTerm.toLowerCase();
  return posts.filter(post => 
    post.title.toLowerCase().includes(term) ||
    post.content.toLowerCase().includes(term) ||
    post.excerpt.toLowerCase().includes(term) ||
    post.tags.some(tag => tag.toLowerCase().includes(term)) ||
    post.category.toLowerCase().includes(term)
  );
};

// Filter posts by category
export const filterPostsByCategory = (posts, category) => {
  if (category === 'Semua') return posts;
  return posts.filter(post => post.category === category);
};

// Filter posts by status
export const filterPostsByStatus = (posts, status) => {
  if (!status) return posts;
  return posts.filter(post => post.status === status);
};

// Get posts statistics
export const getPostsStats = (posts) => {
  return {
    total: posts.length,
    published: posts.filter(post => post.status === 'published').length,
    draft: posts.filter(post => post.status === 'draft').length,
    archived: posts.filter(post => post.status === 'archived').length,
    featured: posts.filter(post => post.featured).length
  };
};

// Sort posts
export const sortPosts = (posts, sortBy = 'publishedAt', sortOrder = 'desc') => {
  return [...posts].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    // Handle date sorting
    if (sortBy === 'publishedAt' || sortBy === 'updatedAt') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    
    // Handle string sorting
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Validate post data
export const validatePost = (postData) => {
  const errors = {};
  
  if (!postData.title || postData.title.trim().length === 0) {
    errors.title = 'Title is required';
  }
  
  if (!postData.slug || postData.slug.trim().length === 0) {
    errors.slug = 'Slug is required';
  }
  
  if (!postData.content || postData.content.trim().length === 0) {
    errors.content = 'Content is required';
  }
  
  if (!postData.category || postData.category.trim().length === 0) {
    errors.category = 'Category is required';
  }
  
  if (postData.title && postData.title.length > 200) {
    errors.title = 'Title must be less than 200 characters';
  }
  
  if (postData.excerpt && postData.excerpt.length > 500) {
    errors.excerpt = 'Excerpt must be less than 500 characters';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};