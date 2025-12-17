import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/AdminLogin';
import Dashboard from './pages/Dashboard';
import ProductsManagement from './pages/ProductsManagement';
import UsersManagement from './pages/UsersManagement';
import SalesReport from './pages/SalesReport';

const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('adminUser'));
  return user && user.rol.id_rol === 1 ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<AdminLogin />} />
        
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/products" element={<ProtectedRoute><ProductsManagement /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><UsersManagement /></ProtectedRoute>} />
        <Route path="/sales" element={<ProtectedRoute><SalesReport /></ProtectedRoute>} />

        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;