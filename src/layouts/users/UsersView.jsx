import { useUserContext } from '../../context/UserContext';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { exportToPDF } from '../../utils/ExportToPdf';
import { Link } from 'react-router-dom';
import { DataTable } from 'primereact/datatable';  
import { Column } from 'primereact/column';        
import { Button } from 'primereact/button';   

export default function UsersView() {
  const { users, deleteUser, loading, error } = useUserContext();
  const { user } = useContext(AuthContext);

  // Solo admin y moderador pueden acceder a esta vista
  const canViewUsers = user && (user.rol === 'admin' || user.rol === 'moderador');
  const isAdmin = user && user.rol === 'admin';

  // Si el usuario no tiene permisos, mostrar mensaje
  if (!canViewUsers) {
    return (
      <div className="p-d-flex p-flex-column p-align-center p-mt-5">
        <h3>Acceso Denegado</h3>
        <p>No tienes permisos para ver la lista de usuarios.</p>
        <p>Solo administradores y moderadores pueden acceder a esta sección.</p>
      </div>
    );
  }

  const handleExport = () => {
    exportToPDF(users, 'Usuarios', ['nombre', 'email', 'edad', 'rol']);
  };

  return (
    <div>
      <h2>Lista de Usuarios</h2>

      {/* Solo admin puede crear usuarios */}
      {isAdmin && (
        <Link to="/usuarios/crear">
          <Button 
            label="Crear nuevo usuario" 
            icon="pi pi-plus" 
            className="p-button-rounded p-button-success p-mb-3" 
          />
        </Link>
      )}

      <Button 
        label="Exportar PDF" 
        icon="pi pi-file-pdf" 
        className="p-button-rounded p-button-warning p-mb-3 p-ml-2" 
        onClick={handleExport} 
      />

      {loading && <p>Cargando usuarios...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <DataTable 
        value={Array.isArray(users) ? users : []} 
        paginator={false} 
        className="p-datatable-sm p-shadow-2 mt-4"
      >
        <Column field="nombre" header="Nombre" />
        <Column field="email" header="Email" />
        <Column field="edad" header="Edad" />
        <Column field="rol" header="Rol" />

        <Column 
          header="Acciones" 
          body={(rowData) => (
            <>
              {/* Solo admin puede editar y eliminar usuarios */}
              {isAdmin && (
                <>
                  <Link to={`/usuarios/editar/${rowData.id}`}>
                    <Button 
                      label="Editar" 
                      icon="pi pi-pencil" 
                      className="p-button-rounded p-button-info mr-2" 
                    />
                  </Link>
                  <Button 
                    label="Eliminar" 
                    icon="pi pi-trash" 
                    className="p-button-rounded p-button-danger" 
                    onClick={() => deleteUser(rowData.id)} 
                  />
                </>
              )}
              {/* Moderador solo puede ver, no editar */}
              {!isAdmin && user.rol === 'moderador' && (
                <span className="p-text-muted">Solo lectura</span>
              )}
            </>
          )}
        />
      </DataTable>
    </div>
  );
}