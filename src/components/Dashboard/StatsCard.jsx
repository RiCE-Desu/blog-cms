import React from 'react';

const StatsCard = ({ 
  title, 
  value, 
  icon, 
  color = 'blue',
  trend,
  trendValue,
  onClick 
}) => {
  const colorClasses = {
    blue: {
      border: 'border-l-blue-500',
      iconBg: 'bg-blue-100',
      iconText: 'text-blue-600',
      trend: 'text-blue-600'
    },
    green: {
      border: 'border-l-green-500',
      iconBg: 'bg-green-100',
      iconText: 'text-green-600',
      trend: 'text-green-600'
    },
    yellow: {
      border: 'border-l-yellow-500',
      iconBg: 'bg-yellow-100',
      iconText: 'text-yellow-600',
      trend: 'text-yellow-600'
    },
    red: {
      border: 'border-l-red-500',
      iconBg: 'bg-red-100',
      iconText: 'text-red-600',
      trend: 'text-red-600'
    },
    purple: {
      border: 'border-l-purple-500',
      iconBg: 'bg-purple-100',
      iconText: 'text-purple-600',
      trend: 'text-purple-600'
    },
    gray: {
      border: 'border-l-gray-500',
      iconBg: 'bg-gray-100',
      iconText: 'text-gray-600',
      trend: 'text-gray-600'
    }
  };

  const currentColor = colorClasses[color];

  return (
    <div 
      className={`
        bg-white p-6 rounded-lg shadow-md border-l-4 ${currentColor.border} 
        card-hover cursor-pointer transition-all duration-300
        ${onClick ? 'hover:shadow-lg' : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className={`w-12 h-12 ${currentColor.iconBg} rounded-full flex items-center justify-center`}>
              <span className={currentColor.iconText}>
                {icon}
              </span>
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              {title}
            </h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">
              {value}
            </p>
            {trend && trendValue && (
              <div className={`flex items-center mt-2 text-sm ${currentColor.trend}`}>
                <span className="font-medium">
                  {trend === 'up' ? '↗' : trend === 'down' ? '↘' : '→'} {trendValue}
                </span>
                <span className="text-gray-500 ml-1">from last month</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;