import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Star, 
  Copy,
  MoreVertical,
  Filter,
  SortAsc,
  SortDesc
} from 'lucide-react';
import Button from '../UI/button.jsx';
import { Input, Select } from '../UI/Input';
import { 
  searchPosts, 
  filterPostsByCategory, 
  filterPostsByStatus, 
  sortPosts, 
  formatDate, 
  truncateText 
} from '../../utils/helpers';
import { categories, statusOptions } from '../../data/sampleData';

const PostList = ({ 
  posts, 
  onEdit, 
  onDelete, 
  onDuplicate, 
  onToggleFeatured, 
  onToggleStatus,
  onNewPost 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortBy, setSortBy] = useState('publishedAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);

  // Filter and sort posts
  let filteredPosts = posts;
  filteredPosts = searchPosts(filteredPosts, searchTerm);
  filteredPosts = filterPostsByCategory(filteredPosts, selectedCategory);
  filteredPosts = filterPostsByStatus(filteredPosts, selectedStatus);
  filteredPosts = sortPosts(filteredPosts, sortBy, sortOrder);

  // Handle post selection
  const handleSelectPost = (postId) => {
    setSelectedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPosts.length === filteredPosts.length) {
      setSelectedPosts([]);
    } else {
      setSelectedPosts(filteredPosts.map(post => post.id));
    }
  };

  // Status badge component
  const StatusBadge = ({ status }) => {
    const statusConfig = {
      published: { bg: 'bg-green-100', text: 'text-green-800', label: 'Published' },
      draft: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Draft' },
      archived: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Archived' }
    };

    const config = statusConfig[status] || statusConfig.draft;

    return (
      <span className={`px-2 py-1 text-xs rounded-full ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  // Post row component
  const PostRow = ({ post }) => {
    const [showActions, setShowActions] = useState(false);

    return (
      <tr className="hover:bg-gray-50 transition-colors">
        <td className="px-6 py-4 whitespace-nowrap">
          <input
            type="checkbox"
            checked={selectedPosts.includes(post.id)}
            onChange={() => handleSelectPost(post.id)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center">
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h4 className="text-sm font-medium text-gray-900 hover:text-blue-600 cursor-pointer">
                  {post.title}
                </h4>
                {post.featured && (
                  <Star size={16} className="text-yellow-500 fill-current" />
                )}
              </div>
              <p className="text-sm text-gray-500 mt-1">
                {truncateText(post.excerpt, 80)}
              </p>
              <div className="flex items-center mt-2 space-x-4 text-xs text-gray-400">
                <span>By {post.author}</span>
                <span>{formatDate(post.publishedAt)}</span>
                {post.tags.length > 0 && (
                  <span>Tags: {post.tags.slice(0, 3).join(', ')}</span>
                )}
              </div>
            </div>
          </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
            {post.category}
          </span>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <StatusBadge status={post.status} />
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          {formatDate(post.publishedAt)}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => onEdit(post)}
              className="text-blue-600 hover:text-blue-900 transition-colors"
              title="Edit"
            >
              <Edit size={16} />
            </button>
            <button 
              onClick={() => onDuplicate(post.id)}
              className="text-gray-600 hover:text-gray-900 transition-colors"
              title="Duplicate"
            >
              <Copy size={16} />
            </button>
            <button 
              onClick={() => onDelete(post.id)}
              className="text-red-600 hover:text-red-900 transition-colors"
              title="Delete"
            >
              <Trash2 size={16} />
            </button>
            <div className="relative">
              <button 
                onClick={() => setShowActions(!showActions)}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <MoreVertical size={16} />
              </button>
              {showActions && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border">
                  <div className="py-1">
                    <button
                      onClick={() => {
                        onToggleFeatured(post.id);
                        setShowActions(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {post.featured ? 'Remove from Featured' : 'Add to Featured'}
                    </button>
                    <button
                      onClick={() => {
                        onToggleStatus(post.id, post.status === 'published' ? 'draft' : 'published');
                        setShowActions(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {post.status === 'published' ? 'Move to Draft' : 'Publish'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Kelola Posts</h2>
        <Button 
          onClick={onNewPost}
          icon={<Plus size={16} />}
          className="mt-4 sm:mt-0"
        >
          Post Baru
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Input
            placeholder="Cari posts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search size={16} />}
          />
          
          <Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            options={categories}
            placeholder="Filter by Category"
          />
          
          <Select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            options={[{ value: '', label: 'All Status' }, ...statusOptions]}
            placeholder="Filter by Status"
          />
          
          <div className="flex space-x-2">
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[
                { value: 'publishedAt', label: 'Date' },
                { value: 'title', label: 'Title' },
                { value: 'category', label: 'Category' },
                { value: 'status', label: 'Status' }
              ]}
            />
            <Button
              variant="outline"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              icon={sortOrder === 'asc' ? <SortAsc size={16} /> : <SortDesc size={16} />}
            />
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedPosts.length > 0 && (
          <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700">
                {selectedPosts.length} posts selected
              </span>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  Bulk Edit
                </Button>
                <Button size="sm" variant="danger">
                  Delete Selected
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedPosts.length === filteredPosts.length && filteredPosts.length > 0}
                    onChange={handleSelectAll}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPosts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <div className="text-gray-500">
                      <FileText size={48} className="mx-auto mb-4 text-gray-300" />
                      <p className="text-lg font-medium">No posts found</p>
                      <p className="text-sm">Try adjusting your search or filter criteria</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredPosts.map(post => (
                  <PostRow key={post.id} post={post} />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination could go here */}
        {filteredPosts.length > 0 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Showing {filteredPosts.length} of {posts.length} posts
            </div>
            {/* Add pagination component here if needed */}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostList;