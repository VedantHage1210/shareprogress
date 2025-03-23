import React, { useEffect, useState } from 'react';
import { FiTarget, FiPlus, FiX, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { addGoal, deleteGoal, setGoals, updateGoal } from '../../../redux/Slices/goalSlice';
import { toast } from 'react-toastify';
import { createGoalApi, deleteGoalApi, fetchAllGoals, updateGoalApi, updateGoalProgressApi } from '../../../services/operations/goalApi';

const Goals = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { goals } = useSelector(state => state.goal);

  const [showAddGoal, setShowAddGoal] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    dueDate: '',
    category: 'Work'
  });

  const categories = ['Work', 'Learning', 'Personal', 'Health', 'Content'];

  useEffect(() => {
    const fetchGoals = async () => {
      const allGoals = await fetchAllGoals(token);
      dispatch(setGoals(allGoals));
    };
    fetchGoals();
  }, [dispatch, token]);

  const resetForm = () => {
    setNewGoal({ title: '', description: '', dueDate: '', category: 'Work' });
    setShowAddGoal(false);
  };

  const addGoalToGoalList = async (e) => {
    e.preventDefault();
    if (newGoal.title && newGoal.dueDate) {
      if (editingGoal) {
        const updatedGoal = await updateGoalApi(token, editingGoal._id, newGoal);
        dispatch(updateGoal(updatedGoal));
        setEditingGoal(null);
      } else {
        const createGoal = await createGoalApi(token, newGoal);
        dispatch(addGoal(createGoal));
      }
      resetForm();
    }
  };

  const deleteGoalFromGoalList = async (goalId) => {
    const success = await deleteGoalApi(token, goalId);
    if (!success) return;
    dispatch(deleteGoal(goalId));
  };

  const editGoal = (goal) => {
    setEditingGoal(goal);
    console.log(typeof (goal.dueDate));
    setNewGoal({
      title: goal.title,
      description: goal.description,
      dueDate: new Date(goal.dueDate).toISOString().split('T')[0],
      category: goal.category
    });
    setShowAddGoal(true);
  };

  const updateProgress = async (goalId, newProgress) => {
    // setGoals(goals.map(goal =>
    //   goal._id === goalId ? { ...goal, progress: newProgress } : goal
    // ));
    const body = {
      progress: newProgress,
    }
    const updatedGoal = await updateGoalProgressApi(token, goalId, body);
    dispatch(updateGoal(updatedGoal));
  };

  return (
    <div className="space-y-8">
      {/* Goals Header */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-secondary-900 dark:text-white">Goals</h2>
            <p className="text-secondary-600 dark:text-secondary-400">
              Track and manage your personal and professional goals
            </p>
          </div>
          <button
            className="btn-primary flex items-center"
            onClick={() => {
              setEditingGoal(null);
              setNewGoal({ title: '', description: '', dueDate: '', category: 'Work' });
              setShowAddGoal(true);
            }}
          >
            <FiPlus className="h-5 w-5 mr-2" />
            Add Goal
          </button>
        </div>
      </div>

      {/* Add/Edit Goal Form */}
      {showAddGoal && (
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              {editingGoal ? 'Edit Goal' : 'New Goal'}
            </h3>
            <button
              onClick={() => {
                setShowAddGoal(false);
                setEditingGoal(null);
              }}
              className="text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>
          <form onSubmit={addGoalToGoalList} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Title
              </label>
              <input
                type="text"
                value={newGoal.title}
                onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-secondary-600 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Description
              </label>
              <textarea
                value={newGoal.description}
                onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-secondary-600 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows="3"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  value={newGoal.dueDate}
                  onChange={(e) => setNewGoal({ ...newGoal, dueDate: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-secondary-600 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Category
                </label>
                <select
                  value={newGoal.category}
                  onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-secondary-600 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end">
              <button type="submit" className="btn-primary">
                {editingGoal ? 'Update Goal' : 'Add Goal'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Goals List */}
      <div className="space-y-6">
        {goals.map(goal => (
          <div
            key={goal._id}
            className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                    {goal.title}
                  </h3>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                    {goal.category}
                  </span>
                </div>
                <p className="text-secondary-600 dark:text-secondary-400 mt-1">
                  {goal.description}
                </p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => editGoal(goal)}
                  className="p-2 text-secondary-600 hover:text-secondary-900 dark:text-secondary-400 dark:hover:text-white"
                >
                  <FiEdit2 className="h-5 w-5" />
                </button>
                <button
                  onClick={() => deleteGoalFromGoalList(goal._id)}
                  className="p-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                >
                  <FiTrash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-secondary-600 dark:text-secondary-400">
                  Due {new Date(goal.dueDate).toLocaleDateString()}
                </span>
                <span className="font-medium text-secondary-900 dark:text-white">
                  {goal.progress}% Complete
                </span>
              </div>
              <div className="relative">
                <input
                  type="range"
                  value={goal.progress}
                  onChange={(e) => updateProgress(goal._id, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 dark:bg-secondary-700 rounded-full appearance-none cursor-pointer"
                  min="0"
                  max="100"
                  step="5"
                />
                <div
                  className="absolute left-0 top-0 h-2 bg-primary-500 rounded-full"
                  style={{ width: `${goal.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Goals;