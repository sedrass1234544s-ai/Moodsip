import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Add Accept-Language if needed, default to 'en'
        const lang = localStorage.getItem('lang') || 'en';
        config.headers['Accept-Language'] = lang;
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            // Redirect to signin - using window.location for simplicity if not in a hook context
            // Alternatively, this can be handled in the AuthProvider
            window.location.href = '/signin';
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
