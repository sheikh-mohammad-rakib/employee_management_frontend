import axios from 'axios';

// Create axios instance
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL ||'/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    requestOTP: (data) => api.post('/auth/request-otp', data),
    verifyOTP: (data) => api.post('/auth/verify-otp', data),
};

// User API
export const userAPI = {
    getProfile: () => api.get('/users/profile'),
    getAllUsers: () => api.get('/users'),
};

// Attendance API
export const attendanceAPI = {
    checkIn: () => api.post('/attendance/check-in'),
    checkOut: () => api.post('/attendance/check-out'),
    getTodayStatus: () => api.get('/attendance/today'),
    getMyRecords: () => api.get('/attendance/my-records'),
    getAllRecords: (params) => api.get('/attendance/all', { params }),
};

// Leave API
export const leaveAPI = {
    create: (data) => api.post('/leaves', data),
    getMyRequests: (params) => api.get('/leaves/my-requests', { params }),
    getAllRequests: (params) => api.get('/leaves/all', { params }),
    updateStatus: (id, status) => api.patch(`/leaves/${id}/status`, { status }),
};

// Task API
export const taskAPI = {
    create: (data) => api.post('/tasks', data),
    getAll: (params) => api.get('/tasks', { params }),
    getById: (id) => api.get(`/tasks/${id}`),
    updateStatus: (id, status) => api.patch(`/tasks/${id}`, { status }),
    delete: (id) => api.delete(`/tasks/${id}`),
};

export default api;
