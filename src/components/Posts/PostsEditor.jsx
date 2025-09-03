import React, { useState, useEffect } from 'react';
import { Save, Eye, ArrowLeft, Image, Link, Bold, Italic } from 'lucide-react';
import Button from '../UI/button.jsx';
import { Input, Textarea, Select } from '../UI/Input.jsx';
import { generateSlug, validatePost, getReadingTime } from '../../utils/helpers.js';
import { categories, statusOptions } from '../../data/sampleData';

const PostEditor = ({ 
  post = null, 
  onSave, 
  onCancel, 
  loading = false 
}) => {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'Tutorial',
    tags: '',
    status: 'draft',
    featured: false,
    image: ''
  });
  const [errors, setErrors] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [readingTime, setReadingTime] = useState('');

  // Initialize form with post data if editing
  useEffect(() => {
    if (post) {
      setFormData({
        title: post.title || '',
        slug: post.slug || '',
        excerpt: post.excerpt || '',
        content: post.content || '',
        category: post.category || 'Tutorial',
        tags: Array.isArray(post.tags) ? post.tags.join(', ') : '',
        status: post.status || 'draft',
        featured: post.featured || false,
        image: post.image || ''
      });
    }
  }, [post]);

  // Update word count and reading time
  useEffect(() => {
    const words = formData.content.trim().split(/\s+/).length;
    setWordCount(words);
    setReadingTime(getReadingTime(formData.content));
  }, [formData.content]);

  // Auto-generate slug from title
  useEffect(() => {
    if (formData.title && !post) { // Only auto-generate for new posts
      const slug = generateSlug(formData.title);
      setFormData(prev => ({ ...prev, slug }));
    }
  }, [formData.title, post]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validation = validatePost(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Process tags
    const processedData = {
      ...formData,
      tags: formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0)
    };

    await onSave(processedData);
  };

  // Insert text at cursor position
  const insertText = (textarea, text) => {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newContent = formData.content.substring(0, start) + text + formData.content.substring(end);
    
    setFormData(prev => ({ ...prev, content: newContent }));
    
    // Reset cursor position
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + text.length;
      textarea.focus();
    }, 0);
  };

  // Toolbar buttons
  const ToolbarButton = ({ icon, onClick, title, shortcut }) => (
    <button
      type="button"
      onClick={onClick}
      title={`${title} ${shortcut ? `(${shortcut})` : ''}`}
      className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
    >
      {icon}
    </button>
  );

  // Preview component
  const PreviewPost = () => (
    <div className="bg-white rounded-lg shadow-sm border p-8 max-w-4xl mx-auto">
      <article className="prose prose-lg max-w-none">
        {formData.image && (
          <img 
            src={formData.image} 
            alt={formData.title}
            className="w-full h-64 object-cover rounded-lg mb-6"
          />
        )}
        
        <div className="mb-6">
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
              {formData.category}
            </span>
            <span>{readingTime}</span>
            {formData.featured && (
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full">
                Featured
              </span>
            )}
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {formData.title || 'Untitled Post'}
          </h1>
          
          {formData.excerpt && (
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              {formData.excerpt}
            </p>
          )}
        </div>
        
        <div className="prose-content">
          {formData.content.split('\n').map((paragraph, index) => {
            if (paragraph.startsWith('# ')) {
              return <h1 key={index} className="text-3xl font-bold mt-8 mb-4">{paragraph.substring(2)}</h1>;
            } else if (paragraph.startsWith('## ')) {
              return <h2 key={index} className="text-2xl font-bold mt-6 mb-3">{paragraph.substring(3)}</h2>;
            } else if (paragraph.startsWith('### ')) {
              return <h3 key={index} className="text-xl font-bold mt-4 mb-2">{paragraph.substring(4)}</h3>;
            } else if (paragraph.trim() === '') {
              return <br key={index} />;
            } else if (paragraph.startsWith('```')) {
              return (
                <pre key={index} className="bg-gray-100 p-4 rounded-lg overflow-x-auto">
                  <code>{paragraph.substring(3)}</code>
                </pre>
              );
            } else {
              return <p key={index} className="mb-4 leading-relaxed">{paragraph}</p>;
            }
          })}
        </div>
        
        {formData.tags && (
          <div className="mt-8 pt-6 border-t">
            <div className="flex flex-wrap gap-2">
              {formData.tags.split(',').map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  #{tag.trim()}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );

  if (showPreview) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-gray-900">Preview</h2>
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowPreview(false)}
              icon={<ArrowLeft size={16} />}
            >
              Back to Editor
            </Button>
            <Button
              onClick={handleSubmit}
              loading={loading}
              icon={<Save size={16} />}
            >
              {post ? 'Update Post' : 'Save Post'}
            </Button>
          </div>
        </div>
        <PreviewPost />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">
          {post ? 'Edit Post' : 'Buat Post Baru'}
        </h2>
        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={onCancel}
            icon={<ArrowLeft size={16} />}
          >
            Cancel
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowPreview(true)}
            icon={<Eye size={16} />}
          >
            Preview
          </Button>
          <Button
            onClick={handleSubmit}
            loading={loading}
            icon={<Save size={16} />}
          >
            {post ? 'Update Post' : 'Save Post'}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title */}
            <Input
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter post title..."
              required
              error={errors.title}
            />

            {/* Slug */}
            <Input
              label="Slug (URL)"
              name="slug"
              value={formData.slug}
              onChange={handleInputChange}
              placeholder="post-url-slug"
              required
              error={errors.slug}
              helpText="URL-friendly version of the title"
            />

            {/* Excerpt */}
            <Textarea
              label="Excerpt"
              name="excerpt"
              value={formData.excerpt}
              onChange={handleInputChange}
              placeholder="Brief description of the post..."
              rows={3}
              error={errors.excerpt}
              helpText="Short summary that appears in post listings"
            />

            {/* Content Editor */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content *
              </label>
              
              {/* Toolbar */}
              <div className="border border-gray-300 rounded-t-lg bg-gray-50 p-2 flex items-center space-x-1">
                <ToolbarButton
                  icon={<Bold size={16} />}
                  title="Bold"
                  shortcut="Ctrl+B"
                  onClick={(e) => {
                    const textarea = e.target.closest('.editor-container').querySelector('textarea');
                    insertText(textarea, '**bold text**');
                  }}
                />
                <ToolbarButton
                  icon={<Italic size={16} />}
                  title="Italic"
                  shortcut="Ctrl+I"
                  onClick={(e) => {
                    const textarea = e.target.closest('.editor-container').querySelector('textarea');
                    insertText(textarea, '*italic text*');
                  }}
                />
                <div className="w-px h-6 bg-gray-300 mx-2" />
                <ToolbarButton
                  icon={<Link size={16} />}
                  title="Insert Link"
                  onClick={(e) => {
                    const textarea = e.target.closest('.editor-container').querySelector('textarea');
                    insertText(textarea, '[link text](https://example.com)');
                  }}
                />
                <ToolbarButton
                  icon={<Image size={16} />}
                  title="Insert Image"
                  onClick={(e) => {
                    const textarea = e.target.closest('.editor-container').querySelector('textarea');
                    insertText(textarea, '![alt text](image-url)');
                  }}
                />
              </div>
              
              <div className="editor-container">
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  placeholder="Write your post content here... 

Use Markdown formatting:
# Heading 1
## Heading 2
**bold text**
*italic text*
[link](url)
![image](url)"
                  rows={20}
                  required
                  className={`w-full px-3 py-3 border-t-0 border-l border-r border-b border-gray-300 rounded-b-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical font-mono text-sm ${
                    errors.content ? 'border-red-500 bg-red-50' : ''
                  }`}
                />
              </div>
              
              {errors.content && (
                <p className="mt-1 text-sm text-red-600">{errors.content}</p>
              )}
              
              {/* Word count */}
              <div className="mt-2 text-sm text-gray-500 flex items-center justify-between">
                <span>{wordCount} words • {readingTime}</span>
                <span className="text-xs">Supports Markdown formatting</span>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Post Settings */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Post Settings</h3>
              
              <div className="space-y-4">
                <Select
                  label="Category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  options={categories.slice(1)} // Remove "Semua"
                  required
                  error={errors.category}
                />

                <Select
                  label="Status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  options={statusOptions}
                  required
                />

                <Input
                  label="Tags"
                  name="tags"
                  value={formData.tags}
                  onChange={handleInputChange}
                  placeholder="React, JavaScript, Tutorial"
                  helpText="Separate tags with commas"
                />

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="featured"
                    id="featured"
                    checked={formData.featured}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="featured" className="ml-2 block text-sm text-gray-900">
                    Featured Post
                  </label>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Featured Image</h3>
              
              <Input
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg"
                helpText="URL of the featured image"
              />
              
              {formData.image && (
                <div className="mt-4">
                  <img 
                    src={formData.image} 
                    alt="Featured" 
                    className="w-full h-32 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>

            {/* SEO Preview */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">SEO Preview</h3>
              
              <div className="space-y-2">
                <div className="text-blue-600 text-sm hover:underline cursor-pointer">
                  yourblog.com/{formData.slug || 'post-slug'}
                </div>
                <div className="text-lg text-blue-800 font-medium">
                  {formData.title || 'Post Title'}
                </div>
                <div className="text-sm text-gray-600">
                  {formData.excerpt || 'Post excerpt will appear here...'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PostEditor;