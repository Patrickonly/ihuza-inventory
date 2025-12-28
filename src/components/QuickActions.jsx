import React from 'react';
import { FiUsers, FiPackage, FiClipboard } from 'react-icons/fi';

const QuickActions = () => {
  const actions = [
    { icon: <FiUsers className="w-5 h-5" />, label: 'View Users', description: 'Manage all users', color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' },
    { icon: <FiPackage className="w-5 h-5" />, label: 'View Products', description: 'Browse inventory', color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' },
    { icon: <FiClipboard className="w-5 h-5" />, label: 'View Assignments', description: 'Track assignments', color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
      <div className="space-y-3">
        {actions.map((action, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors border border-gray-100 dark:border-gray-700"
          >
            <div className="flex items-center space-x-3">
              <div className={`p-2.5 rounded-full ${action.color}`}>
                {action.icon}
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{action.label}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{action.description}</p>
              </div>
            </div>
            <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
              Go
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;