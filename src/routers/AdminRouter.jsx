import React, { Children } from 'react';
import { Navigate } from 'react-router';
import useUserRole from '../Hooks/UseUserRole';
import UseAuth from '../hooks/useAuth';



const AdminRoute = ({ children }) => {
    const { user, loading } = UseAuth();
    const { role, roleLoading } = useUserRole();

    if (loading || roleLoading) {
        return <span className="loading loading-spinner loading-xl"></span>
    }

    if (!user || role !== 'admin') {
        return <Navigate to="/Forbidden "></Navigate>
    }

    return children;
};

export default AdminRoute;