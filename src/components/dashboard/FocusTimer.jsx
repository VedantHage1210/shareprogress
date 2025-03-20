import React, { useState, useEffect } from 'react';
import { FiPlay, FiPause, FiRefreshCw } from 'react-icons/fi';

const FocusTimer = () => {
  const [time, setTime] = useState(25 * 60); // 25 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(25);

  useEffect(() => {
    let interval;

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime(time => time - 1);
      }, 1000);
    } else if (time === 0) {
      setIsActive(false);
    }

    return () => clearInterval(interval);
  }, [isActive, time]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTime(selectedDuration * 60);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const setDuration = (minutes) => {
    setSelectedDuration(minutes);
    setTime(minutes * 60);
    setIsActive(false);
  };

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
      <h2 className="text-xl font-bold text-secondary-900 dark:text-white mb-6">Focus Timer</h2>
      
      <div className="flex flex-col items-center">
        <div className="text-6xl font-bold text-secondary-900 dark:text-white mb-8">
          {formatTime(time)}
        </div>

        <div className="flex space-x-4 mb-8">
          <button
            onClick={toggleTimer}
            className={`btn-primary flex items-center justify-center w-12 h-12 rounded-full ${
              isActive ? 'bg-red-600 hover:bg-red-700' : ''
            }`}
          >
            {isActive ? <FiPause className="h-6 w-6" /> : <FiPlay className="h-6 w-6" />}
          </button>
          <button
            onClick={resetTimer}
            className="btn-secondary flex items-center justify-center w-12 h-12 rounded-full"
          >
            <FiRefreshCw className="h-6 w-6" />
          </button>
        </div>

        <div className="flex space-x-4">
          {[25, 45, 60].map(duration => (
            <button
              key={duration}
              onClick={() => setDuration(duration)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedDuration === duration
                  ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                  : 'text-secondary-600 dark:text-secondary-400 hover:bg-gray-100 dark:hover:bg-secondary-700'
              }`}
            >
              {duration} min
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FocusTimer;