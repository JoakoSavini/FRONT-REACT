import { Fragment, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./layouts/home/index";

import ProductRoutes from "./layouts/products/index";
import { ProductProvider } from "./context/ProductContext";

import UserRoutes from "./layouts/users/index";
import { UserProvider } from "./context/UserContext";

import { AuthProvider, AuthContext } from "./context/AuthContext";
import LoginForm from "./layouts/auth/LoginForm";
import RegisterForm from "./layouts/auth/RegisterForm";

import PrivateRoute from "./utils/PrivateRoute";
import PublicRoute from "./utils/PublicRoute";
import RoleProtectedRoute from "./utils/RoleProtectedRoute";

import "./App.css";
import "primereact/resources/themes/lara-dark-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

// Navbar inline con estilos directos
const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  const canViewUsers = user && (user.rol === 'admin' || user.rol === 'moderador');
  const canViewProducts = !!user;

  return (
    <nav 
      className="p-d-flex p-jc-between p-ai-center p-p-3 p-shadow-2"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        zIndex: 1000,
        background: '#1e1e1e',
        borderBottom: '1px solid #333',
        boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      {/* Espacio izquierdo vacío para balance */}
      <div style={{ flex: 1 }}></div>
      
      {/* Menú de navegación centrado */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
      }}>
        <Link 
          to="/" 
          className="p-mr-3"
          style={{
            color: '#ffffff',
            textDecoration: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#333'}
          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
        >
          Inicio
        </Link>
        
        {user && (
          <>
            {/* Todos los usuarios autenticados pueden ver productos */}
            {canViewProducts && (
              <Link 
                to="/productos" 
                className="p-mr-3"
                style={{
                  color: '#ffffff',
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#333'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                Productos
              </Link>
            )}
            
            {/* Solo admin y moderador pueden ver usuarios */}
            {canViewUsers && (
              <Link 
                to="/usuarios" 
                className="p-mr-3"
                style={{
                  color: '#ffffff',
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#333'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                Usuarios
              </Link>
            )}
          </>
        )}
      </div>
      
      {/* Elementos de usuario a la derecha */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        justifyContent: 'flex-end',
        flex: 1
      }}>
        {!user ? (
          <>
            <Link 
              to="/inicio-sesion" 
              className="p-mr-3"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '4px'
              }}
            >
              Login
            </Link>
            <Link 
              to="/registro"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '4px'
              }}
            >
              Registro
            </Link>
          </>
        ) : (
          <div className="p-d-flex p-ai-center">
            {/* Badge del rol */}
            {user.rol === "admin" && (
              <span 
                className="p-badge p-mr-3" 
                style={{ 
                  backgroundColor: "#007ad9", 
                  color: "#fff", 
                  padding: "2px 6px", 
                  borderRadius: "4px",
                  marginRight: "0.5rem"
                }}
              >
                Admin
              </span>
            )}
            {user.rol === "moderador" && (
              <span 
                className="p-badge p-mr-3" 
                style={{ 
                  backgroundColor: "#4caf50", 
                  color: "#fff", 
                  padding: "2px 6px", 
                  borderRadius: "4px",
                  marginRight: "0.5rem"
                }}
              >
                Moderador
              </span>
            )}
            {user.rol === "cliente" && (
              <span 
                className="p-badge p-mr-3" 
                style={{ 
                  backgroundColor: "#f3d021ff", 
                  color: "#000000ff", 
                  padding: "2px 6px", 
                  borderRadius: "4px",
                  marginRight: "0.5rem"
                }}
              >
                Cliente
              </span>
            )}
            
            <span 
              className="p-mr-3"
              style={{ color: '#ffffff' }}
            >
              Hola, {user.nombre}
            </span>
            <button 
              className="p-button p-button-danger p-button-rounded" 
              onClick={logout}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Fragment>
          <Navbar />
          
          {/* Contenido principal con padding superior */}
          <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
            <Routes>
              {/* Public Routes */}
              <Route
                path="/inicio-sesion"
                element={
                  <PublicRoute>
                    <LoginForm />
                  </PublicRoute>
                }
              />
              <Route
                path="/registro"
                element={
                  <PublicRoute>
                    <RegisterForm />
                  </PublicRoute>
                }
              />

              {/* Home - accesible para todos */}
              <Route path="/" element={<Home />} />

              {/* Productos - todos los usuarios autenticados pueden ver */}
              <Route
                path="/productos/*"
                element={
                  <PrivateRoute>
                    <ProductProvider>
                      <ProductRoutes />
                    </ProductProvider>
                  </PrivateRoute>
                }
              />

              {/* Usuarios - solo admin y moderador pueden acceder */}
              <Route
                path="/usuarios/*"
                element={
                  <RoleProtectedRoute allowedRoles={['admin', 'moderador']} fallbackPath="/">
                    <UserProvider>
                      <UserRoutes />
                    </UserProvider>
                  </RoleProtectedRoute>
                }
              />
            </Routes>
          </div>
        </Fragment>
      </AuthProvider>
    </Router>
  );
}

export default App;