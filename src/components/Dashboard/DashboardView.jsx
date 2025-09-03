import React from 'react';
import { 
  FileText, 
  Eye, 
  Star, 
  Calendar, 
  TrendingUp,
  Users,
  Edit,
  Plus
} from 'lucide-react';
import StatsCard from './StatsCard';
import Button from '../UI/button.jsx';
import { formatDate, truncateText } from '../../utils/helpers.js';

const DashboardView = ({ 
  stats, 
  recentPosts = [], 
  onEditPost, 
  onNewPost 
}) => {
  // Quick actions data
  const quickActions = [
    {
      title: 'Create New Post',
      description: 'Start writing a new blog post',
      icon: <Plus size={24} />,
      color: 'blue',
      action: onNewPost
    },
    {
      title: 'View Analytics',
      description: 'Check your blog performance',
      icon: <TrendingUp size={24} />,
      color: 'green',
      action: () => console.log('Analytics coming soon')
    },
    {
      title: 'Manage Comments',
      description: 'Review and moderate comments',
      icon: <Users size={24} />,
      color: 'yellow',
      action: () => console.log('Comments coming soon')
    }
  ];

  // Recent activity data (mock)
  const recentActivity = [
    {
      id: 1,
      action: 'Post published',
      title: 'Memulai dengan React dan Vite',
      time: '2 hours ago',
      type: 'success'
    },
    {
      id: 2,
      action: 'Post updated',
      title: 'Styling dengan Tailwind CSS',
      time: '5 hours ago',
      type: 'info'
    },
    {
      id: 3,
      action: 'New draft created',
      title: 'Advanced React Patterns',
      time: '1 day ago',
      type: 'warning'
    }
  ];

  const ActivityIcon = ({ type }) => {
    const icons = {
      success: <FileText size={16} className="text-green-600" />,
      info: <Edit size={16} className="text-blue-600" />,
      warning: <Calendar size={16} className="text-yellow-600" />
    };
    return icons[type] || icons.info;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back! Here's what's happening with your blog.
          </p>
        </div>
        <div className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleString('id-ID')}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Posts"
          value={stats.total}
          icon={<FileText size={24} />}
          color="blue"
          trend="up"
          trendValue="+12%"
        />
        <StatsCard
          title="Published"
          value={stats.published}
          icon={<Eye size={24} />}
          color="green"
          trend="up"
          trendValue="+8%"
        />
        <StatsCard
          title="Drafts"
          value={stats.draft}
          icon={<Edit size={24} />}
          color="yellow"
          trend="down"
          trendValue="-3%"
        />
        <StatsCard
          title="Featured"
          value={stats.featured}
          icon={<Star size={24} />}
          color="purple"
          trend="up"
          trendValue="+2%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Posts */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Recent Posts</h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onNewPost}
                  icon={<Plus size={16} />}
                >
                  New Post
                </Button>
              </div>
            </div>
            
            <div className="divide-y divide-gray-200">
              {recentPosts.length === 0 ? (
                <div className="p-8 text-center">
                  <FileText size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 mb-2">No posts yet</p>
                  <p className="text-sm text-gray-400 mb-4">
                    Start by creating your first blog post
                  </p>
                  <Button onClick={onNewPost} icon={<Plus size={16} />}>
                    Create Your First Post
                  </Button>
                </div>
              ) : (
                recentPosts.slice(0, 5).map(post => (
                  <div key={post.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-sm font-medium text-gray-900 truncate">
                            {post.title}
                          </h3>
                          {post.featured && (
                            <Star size={14} className="text-yellow-500 fill-current" />
                          )}
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            post.status === 'published' 
                              ? 'bg-green-100 text-green-800'
                              : post.status === 'draft'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {post.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          {truncateText(post.excerpt, 120)}
                        </p>
                        <div className="flex items-center text-xs text-gray-400 space-x-4">
                          <span className="flex items-center">
                            <Calendar size={12} className="mr-1" />
                            {formatDate(post.publishedAt)}
                          </span>
                          <span>{post.category}</span>
                          <span>{post.tags.length} tags</span>
                        </div>
                      </div>
                      <div className="ml-4 flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEditPost(post)}
                          icon={<Edit size={14} />}
                        />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            </div>
            <div className="p-6 space-y-4">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className="w-full text-left p-4 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 group"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${
                      action.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      action.color === 'green' ? 'bg-green-100 text-green-600' :
                      action.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {action.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      <ActivityIcon type={activity.type} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">{activity.action}</span>
                        <span className="text-gray-600"> • {activity.title}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Blog Health */}
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Blog Health</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Content Quality</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-green-600">85%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">SEO Score</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-yellow-600">72%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Consistency</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-blue-600">90%</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start space-x-3">
                  <TrendingUp size={20} className="text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-blue-900">Tip</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      Publishing consistently helps build audience engagement. Try to maintain a regular posting schedule.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;