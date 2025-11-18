import { Outlet, Navigate } from "react-router-dom"
import { useAuth } from '../contexts/AuthProvider'
export default function PrivateRoute({children}) {

    const { isAuthenticated } = useAuth();

    // const isAuthenticated = localStorage.getItem('user') ? true : false; 
    
    return (
        <>
            {isAuthenticated ? <Outlet  /> : <Navigate to="/login" />};
        </>
    )
}
