import { useNavigate } from "react-router-dom";
import { Container, Form, Button } from "react-bootstrap";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();

  const handleLogin = (event) => {
    event.preventDefault();

    const userData = login(username, password);

    if (userData) {
      if (userData.role === "user") {
        navigate("/perfil");
      } else {
        navigate("/adminPanel");
      }
    } else {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <Container className="mt-5" style={{ maxWidth: 400 }}>
      <h2>Iniciar Sesión</h2>
      <Form onSubmit={handleLogin}>
        <Form.Group className="mb-3" controlId="formBasicUser">
          <Form.Label>Usuario</Form.Label>
          <Form.Control
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ingresa tu usuario"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingresa tu contraseña"
          />
        </Form.Group>

        <Button type="submit" variant="primary">
          Entrar
        </Button>
      </Form>

      <div className="mt-4 p-3 bg-light rounded">
        <h6>Credenciales de prueba:</h6>
        <p>
          <strong>Usuario normal:</strong> usuario123 / 123456
        </p>
        <p>
          <strong>Administrador:</strong> admin / admin123
        </p>
      </div>
    </Container>
  );
}
