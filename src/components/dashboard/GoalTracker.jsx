import React, { useState } from 'react';
import { FiTarget, FiPlus, FiX } from 'react-icons/fi';

const GoalTracker = () => {
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: 'Complete website redesign',
      progress: 75,
      dueDate: '2024-03-15'
    },
    {
      id: 2,
      title: 'Learn React Native',
      progress: 45,
      dueDate: '2024-04-01'
    },
    {
      id: 3,
      title: 'Write 10 blog posts',
      progress: 30,
      dueDate: '2024-03-30'
    }
  ]);

  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', dueDate: '' });

  const addGoal = (e) => {
    e.preventDefault();
    if (newGoal.title && newGoal.dueDate) {
      setGoals([
        ...goals,
        {
          id: Date.now(),
          title: newGoal.title,
          progress: 0,
          dueDate: newGoal.dueDate
        }
      ]);
      setNewGoal({ title: '', dueDate: '' });
      setShowAddGoal(false);
    }
  };

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-secondary-900 dark:text-white">Goals</h2>
        <button 
          className="btn-primary flex items-center"
          onClick={() => setShowAddGoal(true)}
        >
          <FiPlus className="h-5 w-5 mr-2" />
          Add Goal
        </button>
      </div>

      {showAddGoal && (
        <form onSubmit={addGoal} className="mb-6 bg-gray-50 dark:bg-secondary-700 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">New Goal</h3>
            <button 
              type="button"
              onClick={() => setShowAddGoal(false)}
              className="text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <input
                type="text"
                value={newGoal.title}
                onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                placeholder="Enter goal title"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-secondary-600 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
            <div>
              <input
                type="date"
                value={newGoal.dueDate}
                onChange={(e) => setNewGoal({ ...newGoal, dueDate: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-secondary-600 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
            <div className="flex justify-end">
              <button type="submit" className="btn-primary">
                Add Goal
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="space-y-6">
        {goals.map(goal => (
          <div key={goal.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FiTarget className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                <span className="text-secondary-900 dark:text-white font-medium">{goal.title}</span>
              </div>
              <span className="text-sm text-secondary-600 dark:text-secondary-400">
                Due {new Date(goal.dueDate).toLocaleDateString()}
              </span>
            </div>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-primary-600 bg-primary-200 dark:text-primary-400 dark:bg-primary-900/30">
                    Progress
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold inline-block text-primary-600 dark:text-primary-400">
                    {goal.progress}%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-primary-200 dark:bg-primary-900/30">
                <div 
                  style={{ width: `${goal.progress}%` }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary-500"
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalTracker;