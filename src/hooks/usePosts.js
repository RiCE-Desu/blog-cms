import { useState, useEffect } from 'react';
import { initialPosts } from '../data/sampleData';
import { generateSlug, validatePost, getPostsStats } from '../utils/helpers';

export const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load posts from localStorage or use initial data
  useEffect(() => {
    try {
      const savedPosts = localStorage.getItem('blog-posts');
      if (savedPosts) {
        setPosts(JSON.parse(savedPosts));
      } else {
        setPosts(initialPosts);
      }
    } catch (err) {
      console.error('Error loading posts:', err);
      setPosts(initialPosts);
      setError('Failed to load posts from storage');
    } finally {
      setLoading(false);
    }
  }, []);

  // Save posts to localStorage whenever posts change
  useEffect(() => {
    if (!loading && posts.length > 0) {
      try {
        localStorage.setItem('blog-posts', JSON.stringify(posts));
      } catch (err) {
        console.error('Error saving posts:', err);
        setError('Failed to save posts to storage');
      }
    }
  }, [posts, loading]);

  // Create new post
  const createPost = (postData) => {
    try {
      const validation = validatePost(postData);
      if (!validation.isValid) {
        return { success: false, errors: validation.errors };
      }

      const newPost = {
        id: Date.now(),
        ...postData,
        slug: postData.slug || generateSlug(postData.title),
        publishedAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        author: postData.author || 'Admin'
      };

      setPosts(prevPosts => [newPost, ...prevPosts]);
      return { success: true, post: newPost };
    } catch (err) {
      console.error('Error creating post:', err);
      setError('Failed to create post');
      return { success: false, error: 'Failed to create post' };
    }
  };

  // Update existing post
  const updatePost = (postId, postData) => {
    try {
      const validation = validatePost(postData);
      if (!validation.isValid) {
        return { success: false, errors: validation.errors };
      }

      setPosts(prevPosts => 
        prevPosts.map(post => 
          post.id === postId 
            ? { 
                ...post, 
                ...postData, 
                updatedAt: new Date().toISOString().split('T')[0] 
              }
            : post
        )
      );
      return { success: true };
    } catch (err) {
      console.error('Error updating post:', err);
      setError('Failed to update post');
      return { success: false, error: 'Failed to update post' };
    }
  };

  // Delete post
  const deletePost = (postId) => {
    try {
      setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
      return { success: true };
    } catch (err) {
      console.error('Error deleting post:', err);
      setError('Failed to delete post');
      return { success: false, error: 'Failed to delete post' };
    }
  };

  // Get post by ID
  const getPostById = (postId) => {
    return posts.find(post => post.id === parseInt(postId));
  };

  // Get post by slug
  const getPostBySlug = (slug) => {
    return posts.find(post => post.slug === slug);
  };

  // Toggle post status
  const togglePostStatus = (postId, newStatus) => {
    try {
      setPosts(prevPosts => 
        prevPosts.map(post => 
          post.id === postId 
            ? { 
                ...post, 
                status: newStatus,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : post
        )
      );
      return { success: true };
    } catch (err) {
      console.error('Error toggling post status:', err);
      setError('Failed to update post status');
      return { success: false, error: 'Failed to update post status' };
    }
  };

  // Toggle featured status
  const toggleFeatured = (postId) => {
    try {
      setPosts(prevPosts => 
        prevPosts.map(post => 
          post.id === postId 
            ? { 
                ...post, 
                featured: !post.featured,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : post
        )
      );
      return { success: true };
    } catch (err) {
      console.error('Error toggling featured status:', err);
      setError('Failed to toggle featured status');
      return { success: false, error: 'Failed to toggle featured status' };
    }
  };

  // Duplicate post
  const duplicatePost = (postId) => {
    try {
      const originalPost = getPostById(postId);
      if (!originalPost) {
        return { success: false, error: 'Post not found' };
      }

      const duplicatedPost = {
        ...originalPost,
        id: Date.now(),
        title: `${originalPost.title} (Copy)`,
        slug: `${originalPost.slug}-copy`,
        status: 'draft',
        featured: false,
        publishedAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      };

      setPosts(prevPosts => [duplicatedPost, ...prevPosts]);
      return { success: true, post: duplicatedPost };
    } catch (err) {
      console.error('Error duplicating post:', err);
      setError('Failed to duplicate post');
      return { success: false, error: 'Failed to duplicate post' };
    }
  };

  // Bulk actions
  const bulkDeletePosts = (postIds) => {
    try {
      setPosts(prevPosts => prevPosts.filter(post => !postIds.includes(post.id)));
      return { success: true };
    } catch (err) {
      console.error('Error bulk deleting posts:', err);
      setError('Failed to delete selected posts');
      return { success: false, error: 'Failed to delete selected posts' };
    }
  };

  const bulkUpdateStatus = (postIds, newStatus) => {
    try {
      setPosts(prevPosts => 
        prevPosts.map(post => 
          postIds.includes(post.id)
            ? { 
                ...post, 
                status: newStatus,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : post
        )
      );
      return { success: true };
    } catch (err) {
      console.error('Error bulk updating status:', err);
      setError('Failed to update selected posts');
      return { success: false, error: 'Failed to update selected posts' };
    }
  };

  // Clear error
  const clearError = () => {
    setError(null);
  };

  // Get statistics
  const stats = getPostsStats(posts);

  return {
    posts,
    loading,
    error,
    stats,
    createPost,
    updatePost,
    deletePost,
    getPostById,
    getPostBySlug,
    togglePostStatus,
    toggleFeatured,
    duplicatePost,
    bulkDeletePosts,
    bulkUpdateStatus,
    clearError
  };
};