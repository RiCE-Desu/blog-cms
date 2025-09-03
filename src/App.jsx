import React, { useState } from 'react';
import { Menu, Bell, Settings } from 'lucide-react';
import { usePosts } from './hooks/usePosts';

// Components
import Sidebar from './components/Layout/Sidebar.jsx';
import DashboardView from './components/Dashboard/DashboardView';
import PostList from './components/Posts/PostsList';
import PostEditor from './components/Posts/PostsEditor';
import BlogPreview from './components/Posts/BlogPreview.jsx';
import Button from './components/UI/button.jsx';

// Toast notification component
const Toast = ({ message, type = 'success', onClose }) => (
  <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 ${
    type === 'success' ? 'bg-green-500 text-white' :
    type === 'error' ? 'bg-red-500 text-white' :
    'bg-blue-500 text-white'
  }`}>
    <div className="flex items-center justify-between">
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 text-white hover:text-gray-200">
        ×
      </button>
    </div>
  </div>
);

function App() {
  // Posts management
  const { 
    posts, 
    loading, 
    error, 
    stats, 
    createPost, 
    updatePost, 
    deletePost, 
    toggleFeatured, 
    togglePostStatus,
    duplicatePost,
    clearError 
  } = usePosts();

  // UI state
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [toast, setToast] = useState(null);

  // Show toast notification
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Handle new post
  const handleNewPost = () => {
    setEditingPost(null);
    setCurrentView('editor');
  };

  // Handle edit post
  const handleEditPost = (post) => {
    setEditingPost(post);
    setCurrentView('editor');
  };

  // Handle save post
  const handleSavePost = async (postData) => {
    try {
      let result;
      if (editingPost) {
        result = await updatePost(editingPost.id, postData);
        if (result.success) {
          showToast('Post updated successfully!');
          setCurrentView('posts');
          setEditingPost(null);
        } else {
          showToast(result.error || 'Failed to update post', 'error');
        }
      } else {
        result = await createPost(postData);
        if (result.success) {
          showToast('Post created successfully!');
          setCurrentView('posts');
        } else {
          showToast(result.error || 'Failed to create post', 'error');
        }
      }
    } catch (err) {
      showToast('An unexpected error occurred', 'error');
    }
  };

  // Handle cancel editing
  const handleCancelEdit = () => {
    setEditingPost(null);
    setCurrentView('posts');
  };

  // Handle delete post
  const handleDeletePost = async (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const result = await deletePost(postId);
      if (result.success) {
        showToast('Post deleted successfully!');
      } else {
        showToast(result.error || 'Failed to delete post', 'error');
      }
    }
  };

  // Handle duplicate post
  const handleDuplicatePost = async (postId) => {
    const result = await duplicatePost(postId);
    if (result.success) {
      showToast('Post duplicated successfully!');
      handleEditPost(result.post);
    } else {
      showToast(result.error || 'Failed to duplicate post', 'error');
    }
  };

  // Handle toggle featured
  const handleToggleFeatured = async (postId) => {
    const result = await toggleFeatured(postId);
    if (result.success) {
      const post = posts.find(p => p.id === postId);
      showToast(
        `Post ${post?.featured ? 'removed from' : 'added to'} featured!`
      );
    } else {
      showToast(result.error || 'Failed to update post', 'error');
    }
  };

  // Handle toggle status
  const handleToggleStatus = async (postId, newStatus) => {
    const result = await togglePostStatus(postId, newStatus);
    if (result.success) {
      showToast(`Post status changed to ${newStatus}!`);
    } else {
      showToast(result.error || 'Failed to update post status', 'error');
    }
  };

  // Clear any errors
  React.useEffect(() => {
    if (error) {
      showToast(error, 'error');
      clearError();
    }
  }, [error, clearError]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your blog...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          onClick={() => setSidebarOpen(true)}
          icon={<Menu size={20} />}
          className="bg-white shadow-lg"
        />
      </div>

      {/* Top bar - only visible in CMS views */}
      {currentView !== 'preview' && (
        <div className="lg:hidden fixed top-4 right-4 z-50">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              icon={<Bell size={16} />}
              className="bg-white shadow-lg"
            />
            <Button
              variant="outline"
              size="sm"
              icon={<Settings size={16} />}
              className="bg-white shadow-lg"
            />
          </div>
        </div>
      )}

      <div className="flex">
        {/* Sidebar - only show in CMS views */}
        {currentView !== 'preview' && (
          <Sidebar
            currentView={currentView}
            setCurrentView={setCurrentView}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            onNewPost={handleNewPost}
          />
        )}

        {/* Main content */}
        <div className={`flex-1 ${currentView !== 'preview' ? 'lg:ml-0' : ''}`}>
          <main className={`${currentView !== 'preview' ? 'p-4 lg:p-8' : ''}`}>
            {/* Dashboard View */}
            {currentView === 'dashboard' && (
              <DashboardView
                stats={stats}
                recentPosts={posts.slice(0, 5)}
                onEditPost={handleEditPost}
                onNewPost={handleNewPost}
              />
            )}

            {/* Posts Management View */}
            {currentView === 'posts' && (
              <PostList
                posts={posts}
                onEdit={handleEditPost}
                onDelete={handleDeletePost}
                onDuplicate={handleDuplicatePost}
                onToggleFeatured={handleToggleFeatured}
                onToggleStatus={handleToggleStatus}
                onNewPost={handleNewPost}
              />
            )}

            {/* Post Editor View */}
            {currentView === 'editor' && (
              <PostEditor
                post={editingPost}
                onSave={handleSavePost}
                onCancel={handleCancelEdit}
                loading={false}
              />
            )}

            {/* Blog Preview View */}
            {currentView === 'preview' && (
              <BlogPreview posts={posts} />
            )}
          </main>
        </div>
      </div>

      {/* Toast notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Debug info - remove in production */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 left-4 bg-black bg-opacity-75 text-white p-2 rounded text-xs">
          <div>Posts: {posts.length}</div>
          <div>View: {currentView}</div>
          <div>Editing: {editingPost ? editingPost.title : 'None'}</div>
        </div>
      )}
    </div>
  );
}

export default App;