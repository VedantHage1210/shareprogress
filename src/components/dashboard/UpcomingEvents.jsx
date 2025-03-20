import React from 'react';
import { FiCalendar } from 'react-icons/fi';

const UpcomingEvents = () => {
  const events = [
    {
      id: 1,
      title: 'Team Meeting',
      time: '10:00 AM',
      date: 'Today',
      type: 'meeting'
    },
    {
      id: 2,
      title: 'Project Deadline',
      time: '3:00 PM',
      date: 'Tomorrow',
      type: 'deadline'
    },
    {
      id: 3,
      title: 'Client Presentation',
      time: '11:30 AM',
      date: 'Mar 15',
      type: 'presentation'
    },
    {
      id: 4,
      title: 'Weekly Review',
      time: '2:00 PM',
      date: 'Mar 16',
      type: 'meeting'
    }
  ];

  const getEventColor = (type) => {
    switch (type) {
      case 'meeting':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400';
      case 'deadline':
        return 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400';
      case 'presentation':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-secondary-900 dark:text-white">Upcoming Events</h2>
        <FiCalendar className="h-5 w-5 text-secondary-600 dark:text-secondary-400" />
      </div>

      <div className="space-y-4">
        {events.map(event => (
          <div 
            key={event.id}
            className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-secondary-700 transition-colors duration-200"
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getEventColor(event.type)}`}>
              <span className="text-lg font-semibold">{event.time.split(':')[0]}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-secondary-900 dark:text-white font-medium">{event.title}</h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                {event.date} at {event.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 py-2 text-center text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300">
        View Calendar
      </button>
    </div>
  );
};

export default UpcomingEvents;