import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '../pages/LoginPage';
import { CustomerPage } from '../pages/CustomerPage';
import { ManagerPage } from '../pages/ManagerPage';
import { SystemPage } from '../pages/SystemPage';
import { useAuth } from '../context/AuthContext';
import type { Rol } from '../../../domain/model/UserModel';
import { NotPermission } from '../pages/NotPermission';
import { NotFound } from '../pages/NotFound';
import { RegisterPage } from '../pages/RegisterPage';

const PrivateRoute: React.FC<{ rol: Rol, children: React.ReactNode }> = ({ rol , children }) => {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/" />
  }
  if (user?.rol !== rol) {
    return <Navigate to={`/Unauthorized`} />
  }
  return <>{children}</>;
};

export const AppRouter: React.FC = () => {
    return (
        <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/customer" element={
                <PrivateRoute rol={'ROLE_CUSTOMER'}>
                    <CustomerPage />
                </PrivateRoute>
            } />
             <Route path="/manager" element={
                <PrivateRoute rol={'ROLE_MANAGER'}>
                    <ManagerPage />
                </PrivateRoute>
            } />
            <Route path="/system" element={
                <PrivateRoute rol={'ROLE_SYSTEM'}>
                    <SystemPage />
                </PrivateRoute>
            } />
            <Route path="/Unauthorized" element={<NotPermission />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};