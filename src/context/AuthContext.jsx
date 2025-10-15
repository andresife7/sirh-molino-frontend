// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));

    useEffect(() => {
        // Si hay un token, podríamos validar al usuario al cargar la app.
        // Por ahora, lo mantenemos simple. Si hay token, asumimos que está logueado.
        if (token) {
            // Idealmente, aquí harías una llamada a /api/auth/profile para obtener datos del usuario.
            setUser({ loggedIn: true });
        }
    }, [token]);

    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { token, ...userData } = response.data;

            localStorage.setItem('token', token);
            setToken(token);
            setUser(userData);

            return true; // Login exitoso
        } catch (error) {
            console.error('Error en el login:', error.response?.data?.message || error.message);
            return false; // Login fallido
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;