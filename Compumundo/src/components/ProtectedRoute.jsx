import { Container, Alert, Button } from "react-bootstrap";
import { useAuth } from "../hooks/useAuth";
import { useUserContext } from "../context/UserContext";

export default function ProtectedRoute({
  children,
  requiredRole,
  fallbackMessage = "No tienes permisos para acceder a esta página.",
}) {
  const { user, loading } = useUserContext();

  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <div>Cargando...</div>
      </Container>
    );
  }

  if (!user) {
    return (
      <Container className="mt-5">
        <Alert variant="warning">
          <Alert.Heading>Acceso requerido</Alert.Heading>
          <p>Debes iniciar sesión para acceder a esta página.</p>
          <hr />
          <div className="d-flex justify-content-end">
            <Button variant="outline-warning" href="/login">
              Ir a Iniciar Sesión
            </Button>
          </div>
        </Alert>
      </Container>
    );
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Acceso denegado</Alert.Heading>
          <p>
            {fallbackMessage}
            <br />
            <strong>Tu rol actual:</strong> {user.role}
            <br />
            <strong>Rol requerido:</strong> {requiredRole}
          </p>
          <hr />
          <div className="d-flex justify-content-end">
            <Button variant="outline-danger" href="/perfil">
              Volver al Perfil
            </Button>
          </div>
        </Alert>
      </Container>
    );
  }

  return children;
}
