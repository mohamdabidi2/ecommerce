import axios from 'axios';
import useAuthStore from '../store/useAuthStore';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Add token to requests
API.interceptors.request.use((req) => {
    const token = useAuthStore.getState().token;
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default API;
