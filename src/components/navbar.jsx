import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


export default function Navbar() {
    const { user, logout } = useContext(AuthContext);

    const canViewUsers = user && (user.rol === 'admin' || user.rol === 'moderador');
    const canViewProducts = !!user;

    return (
        <nav className="navbar-fixed p-d-flex p-jc-between p-ai-center p-p-3 p-shadow-2">
            <div>
                <Link to="/" className="p-mr-3">Inicio</Link>
                {!user && (
                    <>
                        <Link to="/inicio-sesion" className="p-mr-3">Login</Link>
                        <Link to="/registro">Registro</Link>
                    </>
                )}
                {user && (
                    <>
                        {/* Todos los usuarios autenticados pueden ver productos */}
                        {canViewProducts && (
                            <Link to="/productos" className="p-mr-3">Productos</Link>
                        )}
                        
                        {/* Solo admin y moderador pueden ver usuarios */}
                        {canViewUsers && (
                            <Link to="/usuarios" className="p-mr-3">Usuarios</Link>
                        )}
                        
                        {/* Badges para mostrar el rol */}
                        {user.rol === "admin" && (
                            <span className="p-badge p-mr-3" style={{ background: "#ff9800", color: "#fff" }}>
                                Admin
                            </span>
                        )}
                        {user.rol === "moderador" && (
                            <span className="p-badge p-mr-3" style={{ background: "#4caf50", color: "#fff" }}>
                                Moderador
                            </span>
                        )}
                        {user.rol === "cliente" && (
                            <span className="p-badge p-mr-3" style={{ background: "#2196f3", color: "#fff" }}>
                                Cliente
                            </span>
                        )}
                    </>
                )}
            </div>
            {user && (
                <div className="p-d-flex p-ai-center">
                    <span className="p-mr-3">Hola, {user.nombre}</span>
                    <button className="p-button p-button-danger" onClick={logout}>
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
}