import React from 'react'
import { useSelector } from 'react-redux';
import { useAppSelector } from '../app/hooks';
import { Navigate, Outlet } from 'react-router';

const ProtectedRoute = () => {
    const { isAuthenticated, accessToken } = useAppSelector(state => state.auth);
    if (!isAuthenticated || !accessToken) { 
        return <Navigate to={'/auth/login'} replace/>
    }
    return <Outlet/>
}

export default ProtectedRoute
