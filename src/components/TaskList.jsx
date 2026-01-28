import React, { useState, useEffect } from 'react';
import { taskApi } from '../services/api';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import { FaTasks, FaSpinner, FaExclamationTriangle } from 'react-icons/fa';

const TaskList = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingTask, setEditingTask] = useState(null);

    // Fetch tasks on component mount
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await taskApi.getAll();
            setTasks(response.data);
        } catch (err) {
            setError('Failed to load tasks. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (taskData) => {
        try {
            const response = await taskApi.create(taskData);
            setTasks([response.data, ...tasks]);
            return { success: true };
        } catch (err) {
            return { success: false, error: err.response?.data?.message || 'Failed to create task' };
        }
    };

    const handleUpdate = async (id, taskData) => {
        try {
            const response = await taskApi.update(id, taskData);
            setTasks(tasks.map(task => task._id === id ? response.data : task));
            setEditingTask(null);
            return { success: true };
        } catch (err) {
            return { success: false, error: err.response?.data?.message || 'Failed to update task' };
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;

        try {
            await taskApi.delete(id);
            setTasks(tasks.filter(task => task._id !== id));
        } catch (err) {
            alert('Failed to delete task');
        }
    };

    const handleToggleComplete = async (id, completed) => {
        try {
            await taskApi.update(id, { completed: !completed });
            setTasks(tasks.map(task =>
                task._id === id ? { ...task, completed: !completed } : task
            ));
        } catch (err) {
            console.error('Failed to toggle complete:', err);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <FaSpinner className="animate-spin text-4xl text-primary-600 mb-4" />
                <p className="text-gray-600">Loading tasks...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <header className="mb-10">
                    <div className="flex items-center gap-3 mb-2">
                        <FaTasks className="text-4xl text-primary-600" />
                        <h1 className="text-4xl font-bold text-gray-900">Task Manager</h1>
                    </div>
                    <p className="text-gray-600">A full-stack CRUD application built with MERN stack</p>
                    <div className="flex gap-2 mt-4 text-sm">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">React</span>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">Express</span>
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">MongoDB</span>
                        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">Node.js</span>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Task Form */}
                    <div className="lg:col-span-1">
                        <div className="card sticky top-8">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800">
                                {editingTask ? 'Edit Task' : 'Create New Task'}
                            </h2>
                            <TaskForm
                                onSubmit={editingTask ?
                                    (data) => handleUpdate(editingTask._id, data) :
                                    handleCreate
                                }
                                initialData={editingTask}
                                onCancel={() => setEditingTask(null)}
                            />
                        </div>
                    </div>

                    {/* Right Column - Task List */}
                    <div className="lg:col-span-2">
                        <div className="card">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-800">
                                    Your Tasks <span className="text-primary-600">({tasks.length})</span>
                                </h2>
                                <button
                                    onClick={fetchTasks}
                                    className="btn btn-secondary flex items-center gap-2"
                                >
                                    Refresh
                                </button>
                            </div>

                            {error && (
                                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                                    <FaExclamationTriangle className="text-red-500" />
                                    <p className="text-red-700">{error}</p>
                                </div>
                            )}

                            {tasks.length === 0 ? (
                                <div className="text-center py-12">
                                    <div className="text-gray-400 text-6xl mb-4">📝</div>
                                    <h3 className="text-xl font-medium text-gray-600 mb-2">No tasks yet</h3>
                                    <p className="text-gray-500">Create your first task using the form on the left!</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {tasks.map(task => (
                                        <TaskItem
                                            key={task._id}
                                            task={task}
                                            onEdit={() => setEditingTask(task)}
                                            onDelete={() => handleDelete(task._id)}
                                            onToggleComplete={() => handleToggleComplete(task._id, task.completed)}
                                        />
                                    ))}
                                </div>
                            )}

                            {/* Stats */}
                            {tasks.length > 0 && (
                                <div className="mt-8 pt-6 border-t border-gray-200">
                                    <div className="grid grid-cols-3 gap-4 text-center">
                                        <div>
                                            <p className="text-2xl font-bold text-primary-600">
                                                {tasks.filter(t => !t.completed).length}
                                            </p>
                                            <p className="text-gray-600 text-sm">Pending</p>
                                        </div>
                                        <div>
                                            <p className="text-2xl font-bold text-green-600">
                                                {tasks.filter(t => t.completed).length}
                                            </p>
                                            <p className="text-gray-600 text-sm">Completed</p>
                                        </div>
                                        <div>
                                            <p className="text-2xl font-bold text-purple-600">
                                                {tasks.filter(t => t.priority === 'high').length}
                                            </p>
                                            <p className="text-gray-600 text-sm">High Priority</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Deployment Info */}
                        <div className="mt-6 text-center text-gray-500 text-sm">
                            <p>Full-stack MERN application | Backend: Node.js + Express + MongoDB | Frontend: React + Tailwind CSS</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskList;