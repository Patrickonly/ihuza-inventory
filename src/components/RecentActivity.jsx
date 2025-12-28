import React from 'react';
import { FiPackage, FiUser, FiTool, FiUserPlus } from 'react-icons/fi';

const RecentActivity = () => {
  const activities = [
    { 
      icon: <FiPackage className="w-4 h-4" />, 
      type: 'Product added to inventory', 
      details: 'MacBook Pro 16" M3 (PROD2024001)', 
      date: 'Dec 4, 2024',
      color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
    },
    { 
      icon: <FiUser className="w-4 h-4" />, 
      type: 'Product assigned to Sarah Johnson', 
      details: 'Dell ThinkPad X1 Carbon (PROD20240011)', 
      date: 'Dec 3, 2024',
      color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
    },
    { 
      icon: <FiUser className="w-4 h-4" />, 
      type: 'Product assigned to Michael Brown', 
      details: 'Apple MacBook Air M2 (PROD20240011)', 
      date: 'Dec 2, 2024',
      color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
    },
    { 
      icon: <FiTool className="w-4 h-4" />, 
      type: 'Product sent for maintenance', 
      details: 'HP Spectre x360 - Screen replacement required', 
      date: 'Jan 16, 2024',
      color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
    },
    { 
      icon: <FiUserPlus className="w-4 h-4" />, 
      type: 'New user registered', 
      details: 'Amanda White - Staff Member', 
      date: 'Jan 14, 2024',
      color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
        <button onClick={() => {}} className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">View all</button>
      </div>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className={`p-2.5 rounded-full ${activity.color}`}>
              {activity.icon}
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 dark:text-white text-sm">{activity.type}</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">{activity.details}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{activity.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;