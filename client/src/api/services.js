import axios from './axios';

export const authService = {
    register: (data) => axios.post('/register', data),
    login: (credentials) => axios.post('/login', credentials),
    logout: () => axios.post('/logout'),
    getUser: () => axios.get('/user'),
    updateProfile: (data) => axios.post('/user/update', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
};

export const contentService = {
    getMoods: () => axios.get('/moods'),
    getQuestions: () => axios.get('/random-questions'), 
};

export const quizService = {
    submit: (answers) => axios.post('/submit-answers', { answers }), 
};

export const userService = {
    getHistory: () => axios.get('/history'),
    deleteHistory: (id) => axios.delete(`/history/${id}`),
    getCurrentSuggestion: () => axios.get('/user/history/current-suggestion'),
};
