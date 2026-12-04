import { isExpired } from "react-jwt";
import { Navigate, Outlet } from "react-router";

// Nema token ili e istecen -> /login inaku -> ja prikazuva stranata (Outlet vo slucajov)
export default function ProtectedRoute(){
    const token = localStorage.getItem("token");

    if(!token || isExpired(token)){
        localStorage.removeItem("token");
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}