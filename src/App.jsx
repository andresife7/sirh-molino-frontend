// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx'; // <-- 1. IMPORTAR DASHBOARD
import ProtectedRoute from './components/ProtectedRoute.jsx'; // <-- 2. IMPORTAR RUTA PROTEGIDA
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'; // <-- 1. IMPORTAR
import ResetPasswordPage from './pages/ResetPasswordPage.jsx';   // <-- 2. IMPORTAR

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} /> {/* <-- 3. AÑADIR RUTA */}
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} /> {/* <-- 4. AÑADIR RUTA */}

        {/* 3. CONFIGURAR RUTA PROTEGIDA */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route>

        {/* 4. RUTA POR DEFECTO */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;