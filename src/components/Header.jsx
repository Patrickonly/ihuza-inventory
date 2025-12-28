import React from 'react';
import { useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon, faBell, faCog, faBars } from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Header = ({ setSidebarOpen }) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user } = useAuth();
  const location = useLocation();

  // Get page title from current path
  const getPageTitle = () => {
    const path = location.pathname.slice(1);
    if (!path) return 'Dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 z-20 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 h-16">
      <div className="px-4 md:px-6 h-full flex items-center justify-between">
        {/* Left side - Menu button + Title */}
        <div className="flex items-center space-x-4">
          <button 
            className="lg:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <FontAwesomeIcon icon={faBars} className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{getPageTitle()}</h1>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 hidden sm:block">Welcome Back, {user?.name || 'Admin'}</p>
          </div>
        </div>
        
        {/* Right side - Actions */}
        <div className="flex items-center space-x-2 md:space-x-3">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-white"
            aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDarkMode ? <FontAwesomeIcon icon={faSun} className="w-5 h-5" /> : <FontAwesomeIcon icon={faMoon} className="w-5 h-5" />}
          </button>
          
          <button className="hidden md:block p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-white">
            <FontAwesomeIcon icon={faCog} className="w-5 h-5" />
          </button>
          
          <button className="relative p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-white">
            <FontAwesomeIcon icon={faBell} className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          <div className="hidden md:flex items-center space-x-3 ml-2">
            <span className="text-sm font-medium text-gray-700 dark:text-white">{user?.email || 'admin@ihuza.com'}</span>
            <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="font-semibold text-white">{user?.name?.charAt(0) || 'A'}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;