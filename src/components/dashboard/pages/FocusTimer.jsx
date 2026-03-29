import React, { useState, useEffect, useRef } from 'react';
import { FiPlay, FiPause, FiRefreshCw } from 'react-icons/fi';
import { setSessions, addSession } from '../../../redux/Slices/focusSessionSlice';
import { createFocusSessionApi, getFocusSessionsApi } from '../../../services/operations/focusSessionApi';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Confetti from '../../Confetti';

const FocusTimer = () => {
  const dispatch = useDispatch();
  const { sessions } = useSelector(state => state.session);
  const { token } = useSelector(state => state.auth);

  // Focus timer states
  const [time, setTime] = useState(1 * 60);
  const [isActive, setIsActive] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [startTime, setStartTime] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // Break timer states
  const [showBreakOptions, setShowBreakOptions] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [breakTime, setBreakTime] = useState(0);

  // ------------------ FETCH FOCUS SESSIONS ------------------
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const sessions = await getFocusSessionsApi(token);
        console.log("sessions:", sessions);
        if (!sessions) throw new Error('Problem In Fetching Sessions');
        dispatch(setSessions(sessions));
      } catch (error) {
        toast.error('Failed To Fetch Sessions');
        console.log('Error: ', error.message);
      }
    };
    fetchSessions();
  }, [dispatch, token]);

  // ------------------ FOCUS TIMER LOGIC ------------------
  useEffect(() => {
    console.log("Focus Timer Effect ran");
    console.log({ isActive, time, selectedDuration, token, startTime, isBreak });
    let interval;

    const handleSessionComplete = async () => {
      const now = new Date();
      const sessionData = {
        duration: selectedDuration,
        startTime: startTime.toISOString(),
        endTime: now.toISOString(),
        completedAt: now.toLocaleString(),
        createdAt: startTime.toISOString(),
      };

      // Save session to backend
      const session = await createFocusSessionApi(sessionData, token);
      console.log('I am inside session complete')
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      if (!session) return toast.error('FAILED TO LOAD SESSIONS');
      console.log('Handle session: ', session);
      dispatch(addSession(session));
    };

    if (!isBreak && isActive && time > 0) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime - 1);
      }, 1000);
    } else if (!isBreak && time === 0) {
      setIsActive(false);
      if (startTime) {
        handleSessionComplete();
        resetTimer(false); // false to avoid duplicate storing
        setShowBreakOptions(true); // prompt break options after focus session completes
      }
    }
    return () => clearInterval(interval);
  }, [isActive, time, selectedDuration, token, startTime, isBreak, dispatch]);

  // ------------------ BREAK TIMER LOGIC ------------------
  useEffect(() => {
    let breakInterval;
    if (isBreak && isActive && breakTime > 0) {
      breakInterval = setInterval(() => {
        setBreakTime(prev => prev - 1);
      }, 1000);
    } else if (isBreak && breakTime === 0) {
      // Break is over
      setIsBreak(false);
      toast.success("Break is over. Ready for the next session!");
      resetTimer(false); // Reset focus timer without storing a new session
    }
    return () => clearInterval(breakInterval);
  }, [isBreak, isActive, breakTime]);

  // ------------------ HANDLER FUNCTIONS ------------------
  const handleStart = () => {
    if (!isActive && startTime === null) {
      setStartTime(new Date());
    }
    setIsActive(true);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const storeFocusTimeSession = async () => {
    const now = new Date();
    if (isActive && startTime && !isBreak) {
      const sessionData = {
        duration: ((selectedDuration * 60 - time) / 60).toFixed(2),
        startTime: startTime.toISOString(),
        endTime: now.toISOString(),
        completedAt: now.toLocaleString(),
      };

      const session = await createFocusSessionApi(sessionData, token);
      dispatch(addSession(session));
      console.log('Stored session: ', session);
    }
  };

  // Reset timer; if shouldStore is true, store session before resetting.
  const resetTimer = (shouldStore = true) => {
    if (shouldStore) storeFocusTimeSession();
    setTime(selectedDuration * 60);
    setIsActive(false);
    setStartTime(null);
    // Reset break-related states as well:
    setBreakTime(0);
    setIsBreak(false);
    setShowBreakOptions(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const setDuration = (minutes) => {
    storeFocusTimeSession();
    setSelectedDuration(minutes);
    setTime(minutes * 60);
    setIsActive(false);
    setStartTime(null);
    // Reset break-related states too:
    setBreakTime(0);
    setIsBreak(false);
    setShowBreakOptions(false);
  };

  // ------------------ BREAK HANDLERS ------------------
  const startBreak = (breakMinutes) => {
    setBreakTime(breakMinutes * 60);
    setIsBreak(true);
    setShowBreakOptions(false);
    // Start break timer by setting isActive to true
    setIsActive(true);
  };

  // ------------------ RENDER ------------------
  return (
    <div className="space-y-8">
      <Confetti isActive={showConfetti} />
      {/* Timer Card */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-8 shadow-sm">
        <div className="flex flex-col items-center">
          <div className="text-8xl font-bold text-secondary-900 dark:text-white mb-12">
            {isBreak ? formatTime(breakTime) : formatTime(time)}
          </div>

          <div className="flex space-x-4 mb-12">
            <button
              onClick={isActive ? handlePause : handleStart}
              className={`btn-primary flex items-center justify-center w-16 h-16 rounded-full ${isActive ? 'bg-red-600 hover:bg-red-700' : ''
                }`}
            >
              {isActive ? <FiPause className="h-8 w-8" /> : <FiPlay className="h-8 w-8" />}
            </button>
            <button
              onClick={() => resetTimer(true)}
              className="btn-secondary flex items-center justify-center w-16 h-16 rounded-full"
            >
              <FiRefreshCw className="h-8 w-8" />
            </button>
          </div>

          <div className="flex space-x-4">
            {[1, 45, 60].map(duration => (
              <button
                key={duration}
                onClick={() => setDuration(duration)}
                className={`px-6 py-3 rounded-lg text-base font-medium transition-colors ${selectedDuration === duration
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

      {/* Break Options Modal */}
      {showBreakOptions && (
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm text-center">
          <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
            Focus session complete!
          </h3>
          <p className="text-secondary-600 dark:text-secondary-400 mb-4">
            How long should your break be?
          </p>
          <div className="flex justify-center space-x-4">
            {[5, 15, 30].map(breakDuration => (
              <button
                key={breakDuration}
                onClick={() => startBreak(breakDuration)}
                className="btn-primary px-4 py-2 rounded-lg"
              >
                {breakDuration} min
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Session History */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-secondary-900 dark:text-white mb-6">
          Focus Sessions History
        </h2>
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
                    {new Date(session.completedAt).toLocaleDateString()}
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
