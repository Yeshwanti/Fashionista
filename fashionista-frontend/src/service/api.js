import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('username');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);

export const getClothes = () => api.get('/clothes');
export const addClothing = (data) => api.post('/clothes', data);
export const updateClothing = (id, data) => api.put(`/clothes/${id}`, data);
export const deleteClothing = (id) => api.delete(`/clothes/${id}`);

export const getRecommendations = (data) => api.post('/recommendations', data);

export const saveOutfit = (data) => api.post('/outfits/save', data);
export const getOutfits = () => api.get('/outfits');
export const deleteOutfit = (id) => api.delete(`/outfits/${id}`);

export const getDashboard = () => api.get('/analytics/dashboard');

export default api;