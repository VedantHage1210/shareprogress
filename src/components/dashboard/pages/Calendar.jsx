import React from 'react';
import { FiCalendar, FiClock, FiTarget, FiCheckSquare } from 'react-icons/fi';

const Calendar = () => {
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

  const getEventIcon = (type) => {
    switch (type) {
      case 'meeting':
        return <FiCalendar />;
      case 'deadline':
        return <FiTarget />;
      case 'presentation':
        return <FiCheckSquare />;
      default:
        return <FiClock />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Calendar Header */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-secondary-900 dark:text-white">Calendar</h2>
            <p className="text-secondary-600 dark:text-secondary-400">
              Manage your schedule and upcoming events
            </p>
          </div>
          <button className="btn-primary flex items-center">
            <FiCalendar className="h-5 w-5 mr-2" />
            Add Event
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-sm overflow-hidden">
        {/* Calendar Navigation */}
        <div className="p-4 border-b border-gray-200 dark:border-secondary-700">
          <div className="flex items-center justify-between">
            <button className="btn-secondary">Previous</button>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">March 2024</h3>
            <button className="btn-secondary">Next</button>
          </div>
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 dark:bg-secondary-700">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="bg-gray-50 dark:bg-secondary-800 p-2 text-center">
              <span className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
                {day}
              </span>
            </div>
          ))}
        </div>

        {/* Calendar Dates */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 dark:bg-secondary-700">
          {Array.from({ length: 35 }).map((_, index) => {
            const day = index - 4; // Adjust starting day
            return (
              <div 
                key={index}
                className={`min-h-[100px] bg-white dark:bg-secondary-800 p-2 ${
                  day < 1 || day > 31 ? 'text-gray-400 dark:text-secondary-600' : ''
                }`}
              >
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  {day > 0 && day <= 31 ? day : ''}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-secondary-900 dark:text-white mb-6">Upcoming Events</h2>
        <div className="space-y-4">
          {events.map(event => (
            <div 
              key={event.id}
              className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-secondary-700 transition-colors duration-200"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getEventColor(event.type)}`}>
                {getEventIcon(event.type)}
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
      </div>
    </div>
  );
};

export default Calendar;