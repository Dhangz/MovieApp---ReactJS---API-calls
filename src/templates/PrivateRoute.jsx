import { Outlet, Navigate } from "react-router-dom"


export default function PrivateRoute({children}) {
    
    const isAuthenticated = localStorage.getItem('user') ? true : false; 
    
    return (
        <>
            {isAuthenticated ? <Outlet  /> : <Navigate to="/login" />};
        </>
    )
}
