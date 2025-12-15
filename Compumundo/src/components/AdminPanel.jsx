import { Container, Card, Table, Button, Row, Col } from "react-bootstrap";
import ProtectedRoute from "./ProtectedRoute";

function AdminPanelContent() {
  return (
    <Container className="mt-4">
      <h2>Panel de Administración</h2>
      <p className="text-muted">
        Solo visible para usuarios con rol de administrador
      </p>

      <Row className="mb-4">
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Usuarios</Card.Title>
              <Card.Text>
                <h3>150</h3>
                usuarios registrados
              </Card.Text>
              <Button variant="primary">Gestionar</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Estadísticas</Card.Title>
              <Card.Text>
                <h3>75%</h3>
                actividad del sistema
              </Card.Text>
              <Button variant="success">Ver Reportes</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Configuración</Card.Title>
              <Card.Text>
                <h3>12</h3>
                ajustes del sistema
              </Card.Text>
              <Button variant="warning">Configurar</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card>
        <Card.Header>
          <h5>Usuarios Recientes</h5>
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Rol</th>
                <th>Fecha Registro</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>usuario123</td>
                <td>user</td>
                <td>2024-01-15</td>
                <td>
                  <Button variant="outline-primary" size="sm">
                    Editar
                  </Button>
                </td>
              </tr>
              <tr>
                <td>admin</td>
                <td>admin</td>
                <td>2024-01-10</td>
                <td>
                  <Button variant="outline-primary" size="sm">
                    Editar
                  </Button>
                </td>
              </tr>
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default function AdminPanel() {
  return (
    <ProtectedRoute
      requiredRole="admin"
      fallbackMessage="Esta área es exclusiva para administradores del sistema."
    >
      <AdminPanelContent />
    </ProtectedRoute>
  );
}
