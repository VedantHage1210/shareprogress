import React, { useEffect, useMemo, useState } from 'react';
import { FiCheck, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { setTasks, addTask, updateTask, deleteTask } from '../../../redux/Slices/taskSlice';
import { createTaskApi, deleteTaskApi, fetchAllTasks, updateTaskApi } from '../../../services/operations/taskApi';
import { toast } from 'react-toastify';

const Tasks = () => {
  const dispatch = useDispatch();
  const { token } = useSelector(state => state.auth);
  const { tasks } = useSelector(state => state.task);

  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', priority: 'medium' });
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadTasks = async () => {
      const tasksRes = await fetchAllTasks(token);
      if(!tasksRes) {
        return toast.error('Token Expired!');
      }
      dispatch(setTasks(tasksRes));
    };
    loadTasks();
  }, []);

  const toggleTask = async (taskId) => {
    const task = tasks.find(task => task._id === taskId);
    if(!task) return toast.error('Task Not Found!');

    const isCompleted = !task.completed;
    const data = {
      completed: isCompleted,
      completedAt: isCompleted ? new Date().toISOString() : null,
    };
    const updatedTask = await updateTaskApi(token, taskId, data);
    if(!updatedTask) {
      return toast.error("Can't Update Task!");
    }
    dispatch(updateTask(updatedTask));
  };

  const deleteTaskFromList = async (taskId) => {
    const task = await deleteTaskApi(token, taskId);
    console.log('Deleted Task: ', task);
    if(!task){
      return toast.error("Can't Delete Task");
    }
    toast.error('Task Deleted!');
    dispatch(deleteTask(taskId));
  };

  const addTaskToTaskList = async (e) => {
    e.preventDefault();
    if (newTask.title.trim()) {
      const addedTask = await createTaskApi(token, {
        title: newTask.title,
        completed: false,
        priority: newTask.priority
      });
      console.log('Added Task: ', addedTask);

      dispatch(addTask(addedTask));

      setNewTask({ title: '', priority: 'medium' });
      setShowAddTask(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400';
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400';
      case 'low':
        return 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400';
    }
  };


  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === 'completed') return task.completed;
      if (filter === 'active') return !task.completed;
      return true;
    });
  }, [tasks, filter]);

  return (
    <div className="space-y-8">
      {/* Tasks Header */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-xl font-bold text-secondary-900 dark:text-white">Task List</h2>
            <p className="text-secondary-600 dark:text-secondary-400">
              {tasks.filter(t => !t.completed).length} tasks remaining
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex rounded-lg overflow-hidden border border-gray-200 dark:border-secondary-700">
              {['all', 'active', 'completed'].map((filterOption) => (
                <button
                  key={filterOption}
                  onClick={() => setFilter(filterOption)}
                  className={`px-4 py-2 text-sm font-medium capitalize ${filter === filterOption
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                      : 'text-secondary-600 dark:text-secondary-400 hover:bg-gray-50 dark:hover:bg-secondary-700'
                    }`}
                >
                  {filterOption}
                </button>
              ))}
            </div>
            <button
              className="btn-primary flex items-center"
              onClick={() => setShowAddTask(true)}
            >
              <FiPlus className="h-5 w-5 mr-2" />
              Add Task
            </button>
          </div>
        </div>
      </div>

      {/* Add Task Form */}
      {showAddTask && (
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">New Task</h3>
            <button
              onClick={() => setShowAddTask(false)}
              className="text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>
          <form onSubmit={addTaskToTaskList} className="space-y-4">
            <div>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Enter task title"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-secondary-600 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
            <div className="flex items-center space-x-4">
              <label className="text-sm text-secondary-700 dark:text-secondary-300">Priority:</label>
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                className="px-3 py-1 rounded-lg border border-gray-200 dark:border-secondary-600 bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="flex justify-end">
              <button type="submit" className="btn-primary">
                Add Task
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tasks List */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm">
        <div className="space-y-4">
          {filteredTasks.map(task => (
            <div
              key={task._id}
              className={`flex items-center justify-between p-4 rounded-lg border ${task.completed
                  ? 'bg-gray-50 dark:bg-secondary-700/50 border-gray-200 dark:border-secondary-600'
                  : 'bg-white dark:bg-secondary-700 border-gray-200 dark:border-secondary-600'
                }`}
            >
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => toggleTask(task._id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${task.completed
                      ? 'bg-primary-500 border-primary-500'
                      : 'border-gray-300 dark:border-secondary-500'
                    }`}
                >
                  {task.completed && <FiCheck className="h-4 w-4 text-white" />}
                </button>
                <span className={`text-secondary-900 dark:text-white ${task.completed ? 'line-through text-secondary-500 dark:text-secondary-400' : ''
                  }`}>
                  {task.title}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                  {task.priority}
                </span>
              </div>
              <button
                onClick={() => deleteTaskFromList(task._id)}
                className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
              >
                <FiTrash2 className="h-5 w-5" />
              </button>
            </div>
          ))}
          {filteredTasks.length === 0 && (
            <p className="text-center text-secondary-600 dark:text-secondary-400 py-8">
              No tasks found. {filter === 'all' ? 'Add a new task to get started!' : `No ${filter} tasks.`}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tasks;