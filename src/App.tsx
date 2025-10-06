import React, { useState, useEffect } from 'react';
import TaskItem from './components/TaskItem';
import { Task, FilterType } from './types/Task';

const STORAGE_KEY = 'todo-sis-tasks';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [darkMode, setDarkMode] = useState(false);

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks).map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt),
        }));
        setTasks(parsedTasks);
      } catch (error) {
        console.error('Error parsing saved tasks:', error);
      }
    }

    // Load dark mode preference
    const savedDarkMode = localStorage.getItem('todo-sis-dark-mode');
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('todo-sis-dark-mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addTask = () => {
    if (newTaskText.trim() !== '') {
      const newTask: Task = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        text: newTaskText.trim(),
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setTasks([newTask, ...tasks]);
      setNewTaskText('');
    }
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed, updatedAt: new Date() }
        : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id: string, newText: string) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, text: newText, updatedAt: new Date() }
        : task
    ));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'active':
        return !task.completed;
      case 'completed':
        return task.completed;
      default:
        return true;
    }
  });

  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'dark bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-400 mb-2">
            To-Do SIS
          </h1>
          <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300">
            Stay organized and get things done
          </p>
        </div>

        {/* Dark Mode Toggle */}
        <div className="flex justify-center sm:justify-end mb-6">
          <div className="relative">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`
                relative p-3 rounded-full transition-all duration-300 transform hover:scale-105
                ${darkMode
                  ? 'bg-gray-800 border-2 border-gray-600 shadow-lg hover:bg-gray-700'
                  : 'bg-white border-2 border-gray-300 shadow-lg hover:bg-gray-50'
                }
              `}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <div className="relative w-6 h-6">
                {/* Sun Icon */}
                <svg
                  className={`absolute inset-0 w-6 h-6 text-yellow-500 transition-all duration-300 ${
                    darkMode ? 'opacity-100 rotate-0' : 'opacity-0 rotate-180'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
                {/* Moon Icon */}
                <svg
                  className={`absolute inset-0 w-6 h-6 text-gray-700 transition-all duration-300 ${
                    darkMode ? 'opacity-0 -rotate-180' : 'opacity-100 rotate-0'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              </div>
            </button>
            {/* Theme indicator text */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 dark:text-gray-300 pb-[15px] whitespace-nowrap font-medium">
              {darkMode ? 'Dark Mode' : 'Light Mode'}
            </div>
          </div>
        </div>

        {/* Add Task Input */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Add a new task..."
              className="flex-1 px-4 py-3 text-base sm:text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
            />
            <button
              onClick={addTask}
              disabled={!newTaskText.trim()}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200 font-medium text-base sm:text-lg whitespace-nowrap transform hover:scale-105 active:scale-95"
            >
              <span className="hidden sm:inline">Add Task</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 justify-center">
          {(['all', 'active', 'completed'] as FilterType[]).map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`
                px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all duration-200
                text-sm sm:text-base transform hover:scale-105 active:scale-95
                ${filter === filterType
                  ? 'bg-blue-500 text-white shadow-lg ring-2 ring-blue-300 dark:ring-blue-600'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 shadow-sm hover:shadow-md'
                }
              `}
            >
              <span className="flex items-center gap-2">
                {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                {filterType === 'active' && activeTasks.length > 0 && (
                  <span className="text-xs bg-white bg-opacity-20 px-2 py-0.5 rounded-full font-bold">
                    {activeTasks.length}
                  </span>
                )}
                {filterType === 'completed' && completedTasks.length > 0 && (
                  <span className="text-xs bg-white bg-opacity-20 px-2 py-0.5 rounded-full font-bold">
                    {completedTasks.length}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>

        {/* Task Stats */}
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-4 px-4 py-2 bg-white dark:bg-gray-800 rounded-full shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="text-sm sm:text-base text-gray-700 dark:text-gray-300">
              {tasks.length === 0 ? (
                'No tasks yet. Add one above!'
              ) : (
                <>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">{activeTasks.length}</span>
                  <span className="mx-1 text-gray-700 dark:text-gray-300">active</span>
                  <span className="text-gray-500 dark:text-gray-400">•</span>
                  <span className="mx-1 font-semibold text-green-600 dark:text-green-400">{completedTasks.length}</span>
                  <span className="text-gray-700 dark:text-gray-300">completed</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-3 sm:space-y-4 mb-6">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 sm:py-16">
              <div className="text-6xl sm:text-8xl mb-4">
                {filter === 'active' && tasks.length > 0
                  ? '🎉'
                  : filter === 'completed' && tasks.length > 0
                  ? '📝'
                  : tasks.length === 0
                  ? '📋'
                  : '🔍'}
              </div>
              <div className="text-lg sm:text-xl font-medium text-gray-700 dark:text-gray-300 mb-2">
                {filter === 'active' && tasks.length > 0
                  ? 'All caught up!'
                  : filter === 'completed' && tasks.length > 0
                  ? 'No completed tasks yet'
                  : tasks.length === 0
                  ? 'Your task list is empty'
                  : 'No tasks match the current filter'}
              </div>
              <div className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                {filter === 'active' && tasks.length > 0
                  ? 'No active tasks! Time to relax.'
                  : filter === 'completed' && tasks.length > 0
                  ? 'Complete some tasks to see them here.'
                  : tasks.length === 0
                  ? 'Add your first task to get started.'
                  : 'Try changing the filter above.'}
              </div>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={editTask}
              />
            ))
          )}
        </div>

        {/* Clear Completed Button */}
        {completedTasks.length > 0 && (
          <div className="text-center">
            <button
              onClick={clearCompleted}
              className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 font-medium text-sm sm:text-base transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Clear Completed ({completedTasks.length})
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
