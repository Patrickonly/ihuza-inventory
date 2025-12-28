import React from 'react';
import { FiUsers, FiPackage, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';
import UsersTable from './UsersTable';
import RecentActivity from './RecentActivity';
import QuickActions from './QuickActions';

const Dashboard = () => {
  const stats = [
    { label: 'Total Users', value: '116', icon: <FiUsers className="w-6 h-6" />, bgColor: 'bg-blue-100 dark:bg-blue-900/30', iconColor: 'text-blue-600 dark:text-blue-400' },
    { label: 'Total Products', value: '100', icon: <FiPackage className="w-6 h-6" />, bgColor: 'bg-green-100 dark:bg-green-900/30', iconColor: 'text-green-600 dark:text-green-400' },
    { label: 'Assigned Products', value: '10', icon: <FiCheckCircle className="w-6 h-6" />, bgColor: 'bg-purple-100 dark:bg-purple-900/30', iconColor: 'text-purple-600 dark:text-purple-400' },
    { label: 'Unassigned Products', value: '90', icon: <FiAlertTriangle className="w-6 h-6" />, bgColor: 'bg-yellow-100 dark:bg-yellow-900/30', iconColor: 'text-yellow-600 dark:text-yellow-400' },
  ];

  const recentProducts = [
    { name: 'MacBook Pro 16"', category: 'Laptops', date: 'Dec 10, 2024', status: 'In Stock' },
    { name: 'Dell XPS 13', category: 'Laptops', date: 'Dec 9, 2024', status: 'In Stock' },
    { name: 'iPhone 15 Pro', category: 'Mobile', date: 'Dec 8, 2024', status: 'Low Stock' },
    { name: 'iPad Air', category: 'Tablets', date: 'Dec 7, 2024', status: 'In Stock' },
    { name: 'Surface Pro 9', category: 'Tablets', date: 'Dec 6, 2024', status: 'Out of Stock' },
  ];

  return (
    <div className="space-y-6">
      {/* System Overview Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-start space-x-4">
          <div className="bg-white/20 p-3 rounded-xl">
            <FiPackage className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-1">iHUZA INVENTORY - System Overview</h2>
            <p className="text-blue-100">Monitor your iHUZA inventory and product assignments in real-time.</p>
          </div>
        </div>
        <div className="mt-4 inline-flex items-center text-sm">
          <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
          <span>All Systems Operational</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <div className={stat.iconColor}>
                  {stat.icon}
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Products Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Added Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {recentProducts.map((product, index) => (
            <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">{product.name}</h4>
                <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                  product.status === 'In Stock' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : product.status === 'Low Stock'
                    ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {product.status}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{product.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Users Table - Full Width */}
      <UsersTable />

      {/* Recent Activity & Quick Actions - Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivity />
        <QuickActions />
      </div>
    </div>
  );
};

export default Dashboard;