import React from 'react';
import { FiClock } from 'react-icons/fi';

const ProductivityChart = () => {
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

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-secondary-900 dark:text-white">Weekly Productivity</h2>
        <div className="flex items-center space-x-2 text-secondary-600 dark:text-secondary-400">
          <FiClock className="h-5 w-5" />
          <span>Focus Hours</span>
        </div>
      </div>

      <div className="flex items-end space-x-8 h-64">
        {weeklyData.map((data, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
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

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="bg-gray-50 dark:bg-secondary-700 p-4 rounded-lg">
          <div className="text-sm text-secondary-600 dark:text-secondary-400">Weekly Average</div>
          <div className="text-2xl font-bold text-secondary-900 dark:text-white">
            {(weeklyData.reduce((acc, curr) => acc + curr.hours, 0) / weeklyData.length).toFixed(1)}h
          </div>
        </div>
        <div className="bg-gray-50 dark:bg-secondary-700 p-4 rounded-lg">
          <div className="text-sm text-secondary-600 dark:text-secondary-400">Most Productive Day</div>
          <div className="text-2xl font-bold text-secondary-900 dark:text-white">
            {weeklyData.reduce((max, curr) => curr.hours > max.hours ? curr : max).day}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductivityChart;