import React from 'react';
import { FaEdit, FaTrash, FaCheck, FaClock, FaExclamationCircle } from 'react-icons/fa';
import { format } from 'date-fns';

const TaskItem = ({ task, onEdit, onDelete, onToggleComplete }) => {
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'bg-red-100 text-red-800 border-red-200';
            case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'low': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const formatDate = (dateString) => {
        try {
            return format(new Date(dateString), 'MMM dd, yyyy HH:mm');
        } catch {
            return 'Invalid date';
        }
    };

    return (
        <div className={`border rounded-xl p-5 transition-all hover:shadow-md ${task.completed
                ? 'bg-gray-50 border-gray-300'
                : 'bg-white border-gray-200'
            }`}>
            <div className="flex items-start gap-4">
                {/* Completion Toggle */}
                <button
                    onClick={onToggleComplete}
                    className={`mt-1 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed
                            ? 'bg-green-500 border-green-500 text-white'
                            : 'border-gray-300 hover:border-green-500'
                        }`}
                    aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
                >
                    {task.completed && <FaCheck className="text-sm" />}
                </button>

                {/* Task Content */}
                <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <h3 className={`text-lg font-medium ${task.completed
                                ? 'line-through text-gray-500'
                                : 'text-gray-900'
                            }`}>
                            {task.title}
                        </h3>

                        <div className="flex items-center gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                                {task.priority === 'high' && <FaExclamationCircle className="inline mr-1" />}
                                {task.priority} priority
                            </span>

                            {task.completed && (
                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                                    <FaCheck className="inline mr-1" />
                                    Completed
                                </span>
                            )}
                        </div>
                    </div>

                    {task.description && (
                        <p className={`mb-4 text-gray-600 ${task.completed ? 'line-through' : ''
                            }`}>
                            {task.description}
                        </p>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                                <FaClock />
                                {formatDate(task.createdAt)}
                            </span>
                            {task.updatedAt !== task.createdAt && (
                                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                                    Updated
                                </span>
                            )}
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={onEdit}
                                className="btn btn-secondary flex items-center gap-2 text-sm"
                            >
                                <FaEdit />
                                Edit
                            </button>
                            <button
                                onClick={onDelete}
                                className="btn btn-danger flex items-center gap-2 text-sm"
                            >
                                <FaTrash />
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskItem;