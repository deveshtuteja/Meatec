import React, { useEffect, useState } from 'react';
import { User, Plus, LogOut, Moon, Sun, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { MockAPIService } from '../services/mockApi';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { Task, TaskFormData } from '../types';

export function Dashboard() {
  const { state, dispatch } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | Task['status']>('all');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    dispatch({ type: 'TASKS_LOADING' });
    try {
      const tasks = await MockAPIService.getTasks();
      dispatch({ type: 'TASKS_SUCCESS', payload: tasks });
    } catch (error) {
      dispatch({ type: 'TASKS_ERROR', payload: error instanceof Error ? error.message : 'Failed to load tasks' });
    }
  };

  const handleCreateTask = async (data: TaskFormData) => {
    try {
      const newTask = await MockAPIService.createTask(data);
      dispatch({ type: 'TASK_ADD', payload: newTask });
      setShowForm(false);
    } catch (error) {
      dispatch({ type: 'TASKS_ERROR', payload: 'Failed to create task' });
    }
  };

  const handleUpdateTask = async (data: TaskFormData) => {
    if (!editingTask) return;
    
    try {
      const updatedTask = await MockAPIService.updateTask(editingTask.id, data);
      dispatch({ type: 'TASK_UPDATE', payload: updatedTask });
      setEditingTask(null);
    } catch (error) {
      dispatch({ type: 'TASKS_ERROR', payload: 'Failed to update task' });
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
      await MockAPIService.deleteTask(id);
      dispatch({ type: 'TASK_DELETE', payload: id });
    } catch (error) {
      dispatch({ type: 'TASKS_ERROR', payload: 'Failed to delete task' });
    }
  };

  const handleLogout = () => {
    MockAPIService.logout();
    dispatch({ type: 'AUTH_LOGOUT' });
  };

  const filteredTasks = state.tasks.tasks.filter(task => 
    statusFilter === 'all' || task.status === statusFilter
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Task Manager</h1>
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <User size={16} />
                <span>Welcome, {state.auth.user?.username}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
                className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              >
                {state.darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center gap-2"
              >
                <Plus size={16} />
                New Task
              </button>
              
              <button
                onClick={handleLogout}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 flex items-center gap-2"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {(['all', 'todo', 'in-progress', 'completed'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  statusFilter === filter
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {filter === 'all' ? 'All Tasks' : filter.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                {filter !== 'all' && (
                  <span className="ml-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-2 py-1 rounded-full text-xs">
                    {state.tasks.tasks.filter(t => t.status === filter).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Task Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {state.tasks.tasks.filter(t => t.status === 'todo').length}
            </div>
            <div className="text-gray-600 dark:text-gray-400">To Do</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {state.tasks.tasks.filter(t => t.status === 'in-progress').length}
            </div>
            <div className="text-gray-600 dark:text-gray-400">In Progress</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {state.tasks.tasks.filter(t => t.status === 'completed').length}
            </div>
            <div className="text-gray-600 dark:text-gray-400">Completed</div>
          </div>
        </div>

        {/* Error Message */}
        {state.tasks.error && (
          <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-md p-4 mb-6">
            <div className="flex">
              <X className="h-5 w-5 text-red-400" />
              <div className="ml-3">
                <p className="text-sm text-red-700 dark:text-red-200">
                  {state.tasks.error}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tasks Grid */}
        {state.tasks.loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 dark:text-gray-400 text-lg mb-2">
              {statusFilter === 'all' ? 'No tasks yet' : `No ${statusFilter.replace('-', ' ')} tasks`}
            </div>
            <p className="text-gray-400 dark:text-gray-500 mb-4">
              {statusFilter === 'all' ? 'Create your first task to get started' : 'Try a different filter or create a new task'}
            </p>
            {statusFilter === 'all' && (
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Create Task
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={setEditingTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </main>

      {/* Task Form Modal */}
      {(showForm || editingTask) && (
        <TaskForm
          task={editingTask || undefined}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}