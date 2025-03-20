import React, { useState, useEffect } from 'react';
import { FiPlay, FiPause, FiRefreshCw } from 'react-icons/fi';

const FocusTimer = () => {
  const [time, setTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(25);
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    let interval;

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime(time => time - 1);
      }, 1000);
    } else if (time === 0) {
      setIsActive(false);
      if (isActive) {
        setSessions([
          {
            duration: selectedDuration,
            completedAt: new Date().toLocaleString(),
          },
          ...sessions,
        ]);
      }
    }

    return () => clearInterval(interval);
  }, [isActive, time, selectedDuration]);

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
    <div className="space-y-8">
      {/* Timer Card */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-8 shadow-sm">
        <div className="flex flex-col items-center">
          <div className="text-8xl font-bold text-secondary-900 dark:text-white mb-12">
            {formatTime(time)}
          </div>

          <div className="flex space-x-4 mb-12">
            <button
              onClick={toggleTimer}
              className={`btn-primary flex items-center justify-center w-16 h-16 rounded-full ${
                isActive ? 'bg-red-600 hover:bg-red-700' : ''
              }`}
            >
              {isActive ? <FiPause className="h-8 w-8" /> : <FiPlay className="h-8 w-8" />}
            </button>
            <button
              onClick={resetTimer}
              className="btn-secondary flex items-center justify-center w-16 h-16 rounded-full"
            >
              <FiRefreshCw className="h-8 w-8" />
            </button>
          </div>

          <div className="flex space-x-4">
            {[25, 45, 60].map(duration => (
              <button
                key={duration}
                onClick={() => setDuration(duration)}
                className={`px-6 py-3 rounded-lg text-base font-medium transition-colors ${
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

      {/* Session History */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-secondary-900 dark:text-white mb-6">Focus Sessions History</h2>
        <div className="space-y-4">
          {sessions.map((session, index) => (
            <div 
              key={index}
              className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-secondary-700"
            >
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                  <FiPlay className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="font-medium text-secondary-900 dark:text-white">
                    {session.duration} Minute Session
                  </p>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    {session.completedAt}
                  </p>
                </div>
              </div>
              <span className="text-primary-600 dark:text-primary-400 font-medium">
                Completed
              </span>
            </div>
          ))}
          {sessions.length === 0 && (
            <p className="text-center text-secondary-600 dark:text-secondary-400">
              No focus sessions completed yet. Start your first session!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FocusTimer;