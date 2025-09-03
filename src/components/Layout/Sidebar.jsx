import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  PenTool, 
  Eye, 
  Settings, 
  X,
  Home,
  Plus
} from 'lucide-react';

const Sidebar = ({ 
  currentView, 
  setCurrentView, 
  sidebarOpen, 
  setSidebarOpen, 
  onNewPost 
}) => {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard size={20} />,
      view: 'dashboard'
    },
    {
      id: 'posts',
      label: 'Kelola Posts',
      icon: <FileText size={20} />,
      view: 'posts'
    },
    {
      id: 'editor',
      label: 'Buat Post Baru',
      icon: <PenTool size={20} />,
      view: 'editor',
      action: onNewPost
    },
    {
      id: 'preview',
      label: 'Preview Blog',
      icon: <Eye size={20} />,
      view: 'preview'
    }
  ];

  const handleMenuClick = (item) => {
    if (item.action) {
      item.action();
    }
    setCurrentView(item.view);
    setSidebarOpen(false);
  };

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-4 bg-gray-800 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Home size={20} />
            </div>
            <h1 className="text-xl font-bold">Blog CMS</h1>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Navigation */}
        <nav className="mt-8 px-4">
          <div className="space-y-2">
            {menuItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => handleMenuClick(item)}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200
                  ${currentView === item.view 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }
                `}
              >
                <span className={currentView === item.view ? 'text-white' : 'text-gray-400'}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.label}</span>
                {item.id === 'editor' && (
                  <Plus size={16} className="ml-auto" />
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
          <div className="flex items-center space-x-3 text-sm text-gray-400">
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
              <span className="text-xs font-medium">A</span>
            </div>
            <div>
              <p className="text-white font-medium">Admin</p>
              <p className="text-xs">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;