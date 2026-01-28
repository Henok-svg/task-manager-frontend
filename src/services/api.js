import axios from 'axios';

// For development (localhost)
//const API_URL = 'http://localhost:5000/api/tasks';

// For production (we'll update this later)
const API_URL = 'https://task-manager-backend-hcdg.onrender.com';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor (optional)
api.interceptors.request.use(
    (config) => {
        // You can add auth token here if needed
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor (optional)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export const taskApi = {
    // Get all tasks
    getAll: () => api.get('/'),

    // Get single task
    getById: (id) => api.get(`/${id}`),

    // Create task
    create: (taskData) => api.post('/', taskData),

    // Update task
    update: (id, taskData) => api.put(`/${id}`, taskData),

    // Delete task
    delete: (id) => api.delete(`/${id}`),
};

export default api;