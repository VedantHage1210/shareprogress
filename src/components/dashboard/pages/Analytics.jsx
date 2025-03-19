import React from 'react';
import { FiClock, FiTrendingUp } from 'react-icons/fi';

const Analytics = () => {
  const weeklyData = [
    { day: 'Mon', hours: 6.5 },
    { day: 'Tue', hours: 7.2 },
    { day: 'Wed', hours: 5.8 },
    { day: 'Thu', hours: 8.0 },
    { day: 'Fri', hours: 6.7 },
    { day: 'Sat', hours: 4.2 },
    { day: 'Sun', hours: 3.5 }
  ];

  const maxHours = Math.max(...weeklyData.map(d => d.hours));

  const productivityStats = [
    {
      title: 'Focus Time',
      current: '32h 15m',
      previous: '28h 45m',
      change: '+12%',
      isPositive: true
    },
    {
      title: 'Tasks Completed',
      current: '45',
      previous: '38',
      change: '+18%',
      isPositive: true
    },
    {
      title: 'Goals Achieved',
      current: '8',
      previous: '6',
      change: '+33%',
      isPositive: true
    },
    {
      title: 'Average Daily Hours',
      current: '6.5',
      previous: '5.8',
      change: '+12%',
      isPositive: true
    }
  ];

  return (
    <div className="space-y-8">
      {/* Productivity Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {productivityStats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
            <h3 className="text-sm text-secondary-600 dark:text-secondary-400">{stat.title}</h3>
            <div className="mt-2 flex items-baseline">
              <p className="text-2xl font-semibold text-secondary-900 dark:text-white">
                {stat.current}
              </p>
              <p className={`ml-2 flex items-baseline text-sm font-semibold ${
                stat.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                <FiTrendingUp className="self-center flex-shrink-0 h-4 w-4 mr-1" />
                {stat.change}
              </p>
            </div>
            <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
              from {stat.previous}
            </p>
          </div>
        ))}
      </div>

      {/* Weekly Focus Chart */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-secondary-900 dark:text-white">Weekly Focus Time</h2>
          <div className="flex items-center space-x-2 text-secondary-600 dark:text-secondary-400">
            <FiClock className="h-5 w-5" />
            <span>Hours</span>
          </div>
        </div>

        <div className="flex items-end space-x-8 h-64">
          {weeklyData.map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center group">
              <div className="relative w-full">
                <div 
                  className="absolute bottom-0 w-full bg-primary-200 dark:bg-primary-900/30 rounded-t-lg"
                  style={{ height: `${(data.hours / maxHours) * 100}%` }}
                >
                  <div 
                    className="absolute bottom-0 w-full bg-primary-500 rounded-t-lg transition-all duration-300 hover:bg-primary-600"
                    style={{ height: `${(data.hours / maxHours) * 100}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-primary-700 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {data.hours}h
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-2 text-sm font-medium text-secondary-600 dark:text-secondary-400">
                {data.day}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Productivity Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-secondary-900 dark:text-white mb-6">Most Productive Times</h2>
          <div className="space-y-4">
            {[
              { time: 'Morning (9AM - 12PM)', percentage: 85 },
              { time: 'Afternoon (1PM - 4PM)', percentage: 65 },
              { time: 'Evening (5PM - 8PM)', percentage: 45 }
            ].map((timeSlot, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-secondary-700 dark:text-secondary-300">{timeSlot.time}</span>
                  <span className="text-secondary-900 dark:text-white font-medium">{timeSlot.percentage}%</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-secondary-700 rounded-full">
                  <div 
                    className="h-2 bg-primary-500 rounded-full"
                    style={{ width: `${timeSlot.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-secondary-900 dark:text-white mb-6">Task Completion Rate</h2>
          <div className="space-y-4">
            {[
              { category: 'High Priority', completed: 90, total: 100 },
              { category: 'Medium Priority', completed: 75, total: 100 },
              { category: 'Low Priority', completed: 60, total: 100 }
            ].map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-secondary-700 dark:text-secondary-300">{category.category}</span>
                  <span className="text-secondary-900 dark:text-white font-medium">
                    {(category.completed / category.total * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-secondary-700 rounded-full">
                  <div 
                    className="h-2 bg-accent-500 rounded-full"
                    style={{ width: `${(category.completed / category.total * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;