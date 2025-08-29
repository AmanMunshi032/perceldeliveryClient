import React from 'react';
import UseAuth from '../hooks/useAuth';
import useUserRole from '../Hooks/UseUserRole';
import { Navigate } from 'react-router';

const RiderRoutes = ({children}) => {
     const { user, loading } =UseAuth()
    const { role, roleLoading } = useUserRole();

    if (loading || roleLoading) {
        return <span className="loading loading-spinner loading-xl"></span>
    }

    if (!user || role !== 'rider') {
        return <Navigate to="/Forbidden "></Navigate>
    }
    return  children ;
};

export default RiderRoutes;