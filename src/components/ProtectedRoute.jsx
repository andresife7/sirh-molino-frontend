// src/components/ProtectedRoute.jsx
import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const ProtectedRoute = () => {
    const { token } = useContext(AuthContext);

    // Si hay un token, renderiza el componente hijo (la página que se quiere proteger).
    // Si no, redirige al usuario a la página de login.
    return token ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;