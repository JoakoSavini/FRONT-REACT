import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const RoleProtectedRoute = ({ children, allowedRoles, fallbackPath = "/" }) => {
    const { user } = useContext(AuthContext);
    
    // Si no hay usuario, redirigir al login
    if (!user) {
        return <Navigate to="/inicio-sesion" />;
    }
    
    // Si el rol del usuario no está en los roles permitidos
    if (!allowedRoles.includes(user.rol)) {
        return <Navigate to={fallbackPath} />;
    }
    
    return children;
};

export default RoleProtectedRoute;