import React from 'react';
import { Navigate } from 'react-router-dom';

// Define Props Type
type AuthenticatedRouteProps = {
    children: React.ReactNode;
    requiredRole?: string; 
};

const AuthenticatedRoute: React.FC<AuthenticatedRouteProps> = ({ children, requiredRole }) => {
    const token = localStorage.getItem('token'); // Retrieve the token
    const user = JSON.parse(localStorage.getItem('user') || '{}'); // Parse user info from localStorage

    if (!token) {
        return <Navigate to="/login" />;
    }

    if (requiredRole && user.role !== requiredRole) {
        return <Navigate to="/unauthorized" />;
    }
    return <>{children}</>;
};

export default AuthenticatedRoute;
