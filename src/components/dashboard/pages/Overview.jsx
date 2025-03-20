import React from 'react';
import { FiClock, FiCheckSquare, FiTarget, FiTrendingUp } from 'react-icons/fi';

const Overview = () => {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Focus Time Card */}
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Today's Focus Time</p>
              <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mt-1">3h 45m</h3>
            </div>
            <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
              <FiClock className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
          </div>
          <div className="mt-4">
            <div className="h-2 bg-gray-200 dark:bg-secondary-700 rounded-full">
              <div className="h-2 bg-primary-500 rounded-full" style={{ width: '75%' }} />
            </div>
            <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-2">
              75% of daily goal completed
            </p>
          </div>
        </div>

        {/* Tasks Card */}
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Tasks Completed</p>
              <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mt-1">12/15</h3>
            </div>
            <div className="p-2 bg-accent-100 dark:bg-accent-900/30 rounded-lg">
              <FiCheckSquare className="h-6 w-6 text-accent-600 dark:text-accent-400" />
            </div>
          </div>
          <div className="mt-4">
            <div className="h-2 bg-gray-200 dark:bg-secondary-700 rounded-full">
              <div className="h-2 bg-accent-500 rounded-full" style={{ width: '80%' }} />
            </div>
            <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-2">
              80% completion rate
            </p>
          </div>
        </div>

        {/* Goals Card */}
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Active Goals</p>
              <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mt-1">4</h3>
            </div>
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <FiTarget className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
          <div className="mt-4">
            <div className="h-2 bg-gray-200 dark:bg-secondary-700 rounded-full">
              <div className="h-2 bg-yellow-500 rounded-full" style={{ width: '60%' }} />
            </div>
            <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-2">
              2 goals near completion
            </p>
          </div>
        </div>

        {/* Productivity Score Card */}
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Productivity Score</p>
              <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mt-1">92%</h3>
            </div>
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <FiTrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-sm text-green-600 dark:text-green-400">
              <FiTrendingUp className="h-4 w-4 mr-1" />
              <span>+5% from last week</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-secondary-900 dark:text-white mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {[
            { title: 'Completed 2 hour focus session', time: '2 hours ago', type: 'focus' },
            { title: 'Completed task: Update documentation', time: '3 hours ago', type: 'task' },
            { title: 'Updated goal progress: Learn React Native', time: '5 hours ago', type: 'goal' },
            { title: 'Started new focus session', time: '6 hours ago', type: 'focus' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className={`w-2 h-2 rounded-full ${
                activity.type === 'focus' ? 'bg-primary-500' :
                activity.type === 'task' ? 'bg-accent-500' :
                'bg-yellow-500'
              }`} />
              <div className="flex-1">
                <p className="text-secondary-900 dark:text-white">{activity.title}</p>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;