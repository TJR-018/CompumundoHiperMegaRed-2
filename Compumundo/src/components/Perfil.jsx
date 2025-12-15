import { Container, Card, Button, Row, Col } from "react-bootstrap";
import ProtectedRoute from "./ProtectedRoute";
import { useUserContext } from "../context/UserContext";

function PerfilContent() {
  const { user } = useUserContext();
  return (
    <Container className="mt-4">
      <h2>Mi Perfil</h2>

      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Información del Usuario</Card.Title>
          <Row>
            <Col md={6}>
              <p>
                <strong>Nombre de usuario:</strong> {user.username}
              </p>
              <p>
                <strong>Rol:</strong> {user.role}
              </p>
            </Col>
            <Col md={6}>
              <p>
                <strong>Estado:</strong> Activo
              </p>
              <p>
                <strong>Último acceso:</strong> Hoy
              </p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {user.role === "admin" && (
        <Card bg="primary" text="white">
          <Card.Body>
            <Card.Title>Funciones de Administrador</Card.Title>
            <Card.Text>
              Tienes acceso completo al sistema de administración.
            </Card.Text>
            <Button variant="light" className="me-2">
              Gestionar Usuarios
            </Button>
            <Button variant="outline-light">Ver Logs del Sistema</Button>
          </Card.Body>
        </Card>
      )}

      {user.role === "user" && (
        <Card bg="success" text="white">
          <Card.Body>
            <Card.Title>Área Personal</Card.Title>
            <Card.Text>
              Gestiona tu información personal y actividades.
            </Card.Text>
            <Button variant="light" className="me-2">
              Mis Actividades
            </Button>
            <Button variant="outline-light">Configurar Preferencias</Button>
          </Card.Body>
        </Card>
      )}
      <Button variant="danger" className="mt-3">
        Cerrar Sesión
      </Button>
    </Container>
  );
}

export default function Perfil() {
  return (
    <ProtectedRoute>
      <PerfilContent />
    </ProtectedRoute>
  );
}
