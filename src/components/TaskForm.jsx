import React, { useState, useEffect } from 'react';
import { FaSave, FaTimes, FaPaperPlane } from 'react-icons/fa';

const TaskForm = ({ onSubmit, initialData, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'medium'
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    // Initialize form with editing data
    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || '',
                description: initialData.description || '',
                priority: initialData.priority || 'medium'
            });
        } else {
            setFormData({
                title: '',
                description: '',
                priority: 'medium'
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title.trim()) {
            setError('Title is required');
            return;
        }

        setSubmitting(true);
        setError('');

        const result = await onSubmit(formData);

        if (result.success) {
            if (!initialData) {
                // Clear form after successful creation
                setFormData({
                    title: '',
                    description: '',
                    priority: 'medium'
                });
            }
        } else {
            setError(result.error || 'Something went wrong');
        }

        setSubmitting(false);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-700 text-sm">{error}</p>
                </div>
            )}

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                </label>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="What needs to be done?"
                    disabled={submitting}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                </label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="input-field min-h-[120px]"
                    placeholder="Add details about this task..."
                    disabled={submitting}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority
                </label>
                <div className="flex gap-3">
                    {['low', 'medium', 'high'].map(level => (
                        <label
                            key={level}
                            className={`flex-1 text-center p-3 rounded-lg border-2 cursor-pointer transition-all ${formData.priority === level
                                    ? level === 'high'
                                        ? 'border-red-500 bg-red-50 text-red-700'
                                        : level === 'medium'
                                            ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                                            : 'border-green-500 bg-green-50 text-green-700'
                                    : 'border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <input
                                type="radio"
                                name="priority"
                                value={level}
                                checked={formData.priority === level}
                                onChange={handleChange}
                                className="hidden"
                                disabled={submitting}
                            />
                            <span className="capitalize font-medium">{level}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="flex gap-3 pt-4">
                <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary flex-1 flex items-center justify-center gap-2"
                >
                    {submitting ? (
                        <>
                            <span className="animate-spin">⟳</span>
                            Processing...
                        </>
                    ) : (
                        <>
                            {initialData ? (
                                <>
                                    <FaSave />
                                    Update Task
                                </>
                            ) : (
                                <>
                                    <FaPaperPlane />
                                    Create Task
                                </>
                            )}
                        </>
                    )}
                </button>

                {initialData && (
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={submitting}
                        className="btn btn-secondary flex items-center gap-2"
                    >
                        <FaTimes />
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default TaskForm;