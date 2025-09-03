import React, { useState } from 'react';
import { 
  Calendar, 
  User, 
  Clock, 
  Tag, 
  Star, 
  ArrowRight,
  Search,
  Menu,
  X
} from 'lucide-react';
import { formatDate, getReadingTime, truncateText } from '../../utils/helpers.js';
import { categories } from '../../data/sampleData';

const BlogPreview = ({ posts }) => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filter posts - only show published posts
  const publishedPosts = posts.filter(post => post.status === 'published');
  const featuredPosts = publishedPosts.filter(post => post.featured);
  
  let filteredPosts = publishedPosts;
  if (searchTerm) {
    filteredPosts = filteredPosts.filter(post =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }
  if (selectedCategory !== 'Semua') {
    filteredPosts = filteredPosts.filter(post => post.category === selectedCategory);
  }

  // Blog Header Component
  const BlogHeader = () => (
    <header className="bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white">
      <div className="container mx-auto px-4">
        {/* Navigation */}
        <nav className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <span className="text-xl text-black font-bold">MB</span>
            </div>
            <h1 className="text-xl font-bold">My Blog</h1>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="hover:text-blue-200 transition-colors">Home</a>
            <a href="#" className="hover:text-blue-200 transition-colors">About</a>
            <a href="#" className="hover:text-blue-200 transition-colors">Contact</a>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white border-opacity-20">
            <div className="flex flex-col space-y-2">
              <a href="#" className="py-2 hover:text-blue-200 transition-colors">Home</a>
              <a href="#" className="py-2 hover:text-blue-200 transition-colors">About</a>
              <a href="#" className="py-2 hover:text-blue-200 transition-colors">Contact</a>
            </div>
          </div>
        )}
        
        {/* Hero Section */}
        <div className="text-center py-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to My Blog
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Sharing insights about web development, technology, and creative coding
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white" size={20} />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-full text-gray-900 outline-none ring-2 ring-white ring-opacity-50"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );

  // Post Card Component
  const PostCard = ({ post, featured = false }) => (
    <article className={`
      bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1
      ${featured ? 'md:col-span-2' : ''}
    `}>
      {post.image && (
        <div className={`relative overflow-hidden ${featured ? 'h-64' : 'h-48'}`}>
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute top-4 left-4 flex items-center space-x-2">
            <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
              {post.category}
            </span>
            {post.featured && (
              <span className="px-3 py-1 bg-yellow-500 text-white text-sm rounded-full flex items-center">
                <Star size={14} className="mr-1" />
                Featured
              </span>
            )}
          </div>
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
          <div className="flex items-center">
            <User size={16} className="mr-1" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center">
            <Calendar size={16} className="mr-1" />
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <div className="flex items-center">
            <Clock size={16} className="mr-1" />
            <span>{getReadingTime(post.content)}</span>
          </div>
        </div>
        
        <h2 className={`font-bold text-gray-900 mb-3 hover:text-blue-600 cursor-pointer transition-colors ${
          featured ? 'text-2xl' : 'text-xl'
        }`}>
          {post.title}
        </h2>
        
        <p className="text-gray-600 mb-4 leading-relaxed">
          {truncateText(post.excerpt, featured ? 200 : 120)}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map(tag => (
              <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                #{tag}
              </span>
            ))}
            {post.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{post.tags.length - 3}
              </span>
            )}
          </div>
          
          <button className="flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors">
            Read More
            <ArrowRight size={16} className="ml-1" />
          </button>
        </div>
      </div>
    </article>
  );

  // Category Filter Component
  const CategoryFilter = () => (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter by Category</h3>
      <div className="flex flex-wrap gap-3">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
            {category !== 'Semua' && (
              <span className="ml-2 text-xs opacity-75">
                ({publishedPosts.filter(post => post.category === category).length})
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );

  // No Posts Component
  const NoPosts = () => (
    <div className="text-center py-16">
      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Search size={32} className="text-gray-400" />
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-4">No Posts Found</h3>
      <p className="text-gray-600 max-w-md mx-auto">
        {searchTerm || selectedCategory !== 'Semua' 
          ? 'Try adjusting your search or filter criteria to find what you\'re looking for.'
          : 'There are no published posts yet. Check back later for new content!'
        }
      </p>
      {(searchTerm || selectedCategory !== 'Semua') && (
        <button
          onClick={() => {
            setSearchTerm('');
            setSelectedCategory('Semua');
          }}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Clear Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <BlogHeader />
      
      <main className="container mx-auto px-4 py-12">
        {publishedPosts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <User size={32} className="text-gray-400" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Coming Soon</h2>
            <p className="text-gray-600 text-lg max-w-md mx-auto">
              We're working on some amazing content. Check back soon for our latest posts!
            </p>
          </div>
        ) : (
          <>
            <CategoryFilter />
            
            {/* Featured Posts Section */}
            {featuredPosts.length > 0 && selectedCategory === 'Semua' && !searchTerm && (
              <section className="mb-12">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold text-gray-900">Featured Posts</h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {featuredPosts.slice(0, 3).map(post => (
                    <PostCard 
                      key={post.id} 
                      post={post} 
                      featured={featuredPosts.indexOf(post) === 0}
                    />
                  ))}
                </div>
              </section>
            )}
            
            {/* All Posts Section */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-gray-900">
                  {searchTerm ? `Search Results for "${searchTerm}"` : 
                   selectedCategory !== 'Semua' ? `${selectedCategory} Posts` : 'Latest Posts'}
                </h2>
                <div className="text-sm text-gray-500">
                  {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'}
                </div>
              </div>
              
              {filteredPosts.length === 0 ? (
                <NoPosts />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPosts.map(post => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="font-bold">B</span>
                </div>
                <h3 className="text-xl font-bold">My Blog</h3>
              </div>
              <p className="text-gray-400">
                Sharing knowledge and insights about web development, technology, and creative coding.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Categories</h4>
              <div className="space-y-2">
                {categories.slice(1, 5).map(category => (
                  <a key={category} href="#" className="block text-gray-400 hover:text-white transition-colors">
                    {category}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect</h4>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Twitter</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">GitHub</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors">Email</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 My Blog. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogPreview;