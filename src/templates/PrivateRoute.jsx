import { Outlet, Navigate } from "react-router-dom"
import { useAuth } from '../contexts/AuthProvider'

export default function PrivateRoute() {

    const { user, isLoading } = useAuth();
    
    
    return (
        <>
            {user ? <Outlet/> : <Navigate to="/login" />};
        </>
    )
}
