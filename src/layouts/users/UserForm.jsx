import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useUserContext } from "../../context/UserContext"; 
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { Button } from "primereact/button";
import { AuthContext } from "../../context/AuthContext";

const validationSchema = Yup.object({
  nombre: Yup.string()
    .required("El nombre es requerido"),

  password: Yup.string()
    .when('$isEdit', {
      is: false,
      then: (schema) => schema.required("La contraseña es requerida").min(6, "La contraseña debe tener al menos 6 caracteres"),
      otherwise: (schema) => schema.optional().min(6, "La contraseña debe tener al menos 6 caracteres")
    }),

  email: Yup.string()
    .email("Debe ser un email válido")
    .required("El email es requerido"),

  edad: Yup.number()
    .typeError("La edad debe ser un número")
    .integer("La edad debe ser un número entero")
    .positive("La edad debe ser mayor que 0")
    .required("La edad es requerida"),

  rol: Yup.string()
    .required("El rol es requerido"),
});

export default function UserForm() {
  const { users, addUser, editUser } = useUserContext();
  const { user } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState({
    nombre: "",
    email: "",
    password: "",
    edad: 0,
    rol: "cliente",
  });

  const isEdit = Boolean(id);
  const isAdmin = user && user.rol === 'admin';

  // Solo admin puede crear/editar usuarios
  if (!isAdmin) {
    return (
      <div className="p-d-flex p-flex-column p-align-center p-mt-5">
        <h3>Acceso Denegado</h3>
        <p>No tienes permisos para {isEdit ? 'editar' : 'crear'} usuarios.</p>
        <p>Solo administradores pueden realizar esta acción.</p>
        <Button 
          label="Volver a la lista" 
          icon="pi pi-arrow-left"
          className="p-button-secondary" 
          onClick={() => navigate("/usuarios")} 
        />
      </div>
    );
  }

  useEffect(() => {
    if (isEdit) {
      const userToEdit = users.find((p) => p.id === Number(id));
      if (userToEdit) {
        setInitialValues({
          nombre: userToEdit.nombre || "",
          email: userToEdit.email || "",
          password: "", // No mostrar la contraseña actual
          edad: userToEdit.edad || 0,
          rol: userToEdit.rol || "cliente",
        });
      }
    }
  }, [id, users, isEdit]);

  const handleSubmit = async (values) => {
    try {
      // Si estamos editando y no se proporciona password, no lo incluimos
      const dataToSend = { ...values };
      if (isEdit && !dataToSend.password.trim()) {
        delete dataToSend.password;
      }

      if (isEdit) {
        await editUser(Number(id), dataToSend);
      } else {
        await addUser(dataToSend);
      }
      navigate("/usuarios");
    } catch (error) {
      console.error("Error al enviar formulario:", error);
      alert("Hubo un error al procesar la solicitud");
    }
  };

  return (
    <div className="p-d-flex p-flex-column p-align-center p-mt-3">
      <h2>{isEdit ? "Editar" : "Crear"} Usuario</h2>
      <Formik
        initialValues={initialValues}
        enableReinitialize
        validationSchema={validationSchema}
        context={{ isEdit }}
        onSubmit={handleSubmit}
      >
        <Form
          className="p-d-flex p-flex-column p-gap-3"
          style={{ width: "100%", maxWidth: "400px" }}
        >
          <div>
            <label>Nombre:</label>
            <Field
              name="nombre"
              className="p-inputtext p-component p-mb-3"
              placeholder="Nombre del usuario"
            />
            <ErrorMessage
              name="nombre"
              component="div"
              className="p-text-danger"
            />
          </div>

          <div>
            <label>Email:</label>
            <Field
              name="email"
              type="email"
              className="p-inputtext p-component p-mb-3"
              placeholder="Email del usuario"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="p-text-danger"
            />
          </div>

          <div>
            <label>{isEdit ? "Nueva Contraseña (opcional):" : "Contraseña:"}</label>
            <div className="p-inputgroup p-mb-1">
              <Field
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder={isEdit ? "Dejar vacío para mantener actual" : "Contraseña del usuario"}
                className="p-inputtext p-component"
              />
              <span
                className="p-inputgroup-addon"
                style={{ cursor: "pointer" }}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                <i className={`pi ${showPassword ? "pi-eye-slash" : "pi-eye"}`} />
              </span>
            </div>
            <ErrorMessage
              name="password"
              component="div"
              className="p-text-danger"
            />
          </div>

          <div>
            <label>Edad:</label>
            <Field
              name="edad"
              type="number"
              className="p-inputtext p-component p-mb-3"
              placeholder="Edad"
            />
            <ErrorMessage
              name="edad"
              component="div"
              className="p-text-danger"
            />
          </div>

          <div>
            <label>Rol:</label>
            <Field name="rol" as="select" className="p-inputtext p-component p-mb-3">
              <option value="admin">Admin</option>
              <option value="moderador">Moderador</option>
              <option value="cliente">Cliente</option>
            </Field>
            <ErrorMessage
              name="rol"
              component="div"
              className="p-text-danger"
            />
          </div>

          <div className="p-d-flex p-gap-3">
            <Button
              type="submit"
              label={isEdit ? "Actualizar" : "Crear"}
              className="p-button-success p-button-rounded"
            />
            <Button
              label="Volver"
              className="p-button-secondary p-button-rounded"
              onClick={() => navigate("/usuarios")}
              type="button"
            />
          </div>
        </Form>
      </Formik>
    </div>
  );
}