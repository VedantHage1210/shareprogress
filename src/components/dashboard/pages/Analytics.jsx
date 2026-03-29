import React, { useEffect, useState } from 'react';
import { FiClock, FiTrendingUp } from 'react-icons/fi';
import { getAnalyticsData } from '../../../services/operations/analyticsApi';
import { useSelector } from 'react-redux';

const Analytics = () => {
  const { token } = useSelector(state => state.auth);
  const [analytics, setAnalytics] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const {
    weekGraph = [],
    totalFocusHoursThisWeek = 0,
    tasksCompletedThisWeek = 0,
    goalsCompleted = 0,
    mostProductiveTimes = [],
    taskCompletionRate = {},
  } = analytics || {};  // Use an empty object as a fallback

  console.log('Analytics: ', analytics);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setAnalyticsLoading(true);
        const analytics = await getAnalyticsData(token);
        setAnalytics(analytics);
        setAnalyticsLoading(false);
        console.log('Analytics: ', analytics);
      } catch (error) {
        console.log('Analytics Fetch Error: ', error);
      }
    };
    fetchAnalytics();
  }, [token]);
  
  const maxHours = Math.max(...weekGraph.map(d => d.focusHours));
  const avgHours = (totalFocusHoursThisWeek/7).toFixed(2);

  const productivityStats = [
    {
      title: 'Focus Time',
      current: `${totalFocusHoursThisWeek} Hrs`,
      change: '+12%',
      isPositive: true
    },
    {
      title: 'Tasks Completed',
      current: tasksCompletedThisWeek,
      change: '+18%',
      isPositive: true
    },
    {
      title: 'Goals Achieved',
      current: goalsCompleted,
      change: '+33%',
      isPositive: true
    },
    {
      title: 'Average Daily Hours',
      current: `${avgHours} Hrs`,
      change: '+12%',
      isPositive: true
    }
  ];

  return (
    analyticsLoading?
    <div className='flex flex-col items-center justify-center w-full min-h-[calc(100vh-300px)]'>
      <div className='spinner'></div>
      <div className='font-bold mt-2 text-[#2e66cf]'>Loading...</div>
    </div>
    :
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
              <p className={`ml-2 flex items-baseline text-sm font-semibold ${stat.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                <FiTrendingUp className="self-center flex-shrink-0 h-4 w-4 mr-1" />
                {stat.change}
              </p>
            </div>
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
          {weekGraph.map((data, index) => (
            <div key={index} className="flex-1 h-full flex flex-col items-center group">
              <div className="relative w-full h-full">
                <div
                  className="absolute w-full bg-primary-200 dark:bg-primary-900/30 rounded-t-lg bottom-0"
                  style={{ height: `${(data.focusHours / maxHours) * 100}%` }}
                >
                  <div
                    className="absolute w-full bg-primary-500 rounded-t-lg transition-all duration-300 hover:bg-primary-600 h-full"
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-primary-700 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {data.focusHours}h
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
            {mostProductiveTimes.map((timeSlot, index) => (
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
            {Object.entries(taskCompletionRate).map(([priority, completionRate], index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-secondary-700 dark:text-secondary-300 capitalize">{`${priority} Priority`}</span>
                  <span className="text-secondary-900 dark:text-white font-medium">
                    {completionRate}%
                  </span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-secondary-700 rounded-full">
                  <div
                    className="h-2 bg-accent-500 rounded-full"
                    style={{ width: `${completionRate}%` }}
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