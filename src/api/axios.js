// src/api/axios.js
import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

// Esto es un interceptor: una función que se ejecuta ANTES de cada petición.
// Su trabajo es tomar el token que guardaremos en el navegador y añadirlo
// a los headers de la petición, para que el backend sepa que estamos autorizados.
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

export default api;