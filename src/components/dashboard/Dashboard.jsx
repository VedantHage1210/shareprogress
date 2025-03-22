import React from 'react';
import { useState } from 'react';
import { FiHome, FiClock, FiCheckSquare, FiTarget, FiBarChart2, FiCalendar, FiMenu, FiX } from 'react-icons/fi';
import Overview from './pages/Overview';
import FocusTimer from './pages/FocusTimer';
import Tasks from './pages/Tasks';
import Goals from './pages/Goals';
import Analytics from './pages/Analytics';
import Calendar from './pages/Calendar';

const Dashboard = () => {
  const [currentPage, setCurrentPage] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navigation = [
    { id: 'overview', name: 'Overview', icon: FiHome },
    { id: 'focus', name: 'Focus Timer', icon: FiClock },
    { id: 'tasks', name: 'Tasks', icon: FiCheckSquare },
    { id: 'goals', name: 'Goals', icon: FiTarget },
    { id: 'analytics', name: 'Analytics', icon: FiBarChart2 },
    { id: 'calendar', name: 'Calendar', icon: FiCalendar },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <Overview />;
      case 'focus':
        return <FocusTimer />;
      case 'tasks':
        return <Tasks />;
      case 'goals':
        return <Goals />;
      case 'analytics':
        return <Analytics />;
      case 'calendar':
        return <Calendar />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-secondary-900">
      {/* Sidebar */}
      <div className={`fixed mt-28 inset-y-0 left-0 z-30 w-64 bg-white dark:bg-secondary-800 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0`}>
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200 dark:border-secondary-700">
            <div className="flex items-center">
              <svg className="h-8 w-8 text-primary-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              <span className="ml-2 text-xl font-bold text-secondary-900 dark:text-white">ShareProgress</span>
            </div>
            <button 
              className="lg:hidden text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200"
              onClick={() => setIsSidebarOpen(false)}
            >
              <FiX className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  currentPage === item.id
                    ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                    : 'text-secondary-600 dark:text-secondary-400 hover:bg-gray-100 dark:hover:bg-secondary-700'
                }`}
              >
                <item.icon className="h-5 w-5 mr-3" />
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-64 mt-28 flex flex-col flex-1 min-h-screen">
        {/* Header */}
        <header className="bg-white dark:bg-secondary-800 shadow-sm">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <button
              className="lg:hidden text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200"
              onClick={() => setIsSidebarOpen(true)}
            >
              <FiMenu className="h-6 w-6" />
            </button>
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
                {navigation.find(item => item.id === currentPage)?.name}
              </h1>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;