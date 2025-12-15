import { Container, Row, Col, Alert, Spinner } from "react-bootstrap";
import ProductoCard from "./ProductoCard";
import { useState, useEffect } from "react";
import axios from "axios";
const API_BASE = "https://693f564412c964ee6b6fa905.mockapi.io/producto";
const sampleProducts = [
  {
    id: 1,
    name: "Laptop Gamer",
    description: "Laptop potente para jugar y trabajar",
    price: 1200000,
    image: "",
    stock: 15,
  },
  {
    id: 2,
    name: "Memoria Ram DDR5 16GB",
    description: "",
    price: 80000,
    image: "",
    stock: 8,
  },
  {
    id: 3,
    name: "Auriculares Logitech",
    description: "Auriculares Bluetooth",
    price: 150000,
    image: "",
    stock: 25,
  },
  {
    id: 4,
    name: "Smart Watch",
    description: "Reloj inteligente con sensores para monitorear tu salud",
    price: 25000,
    image: "",
    stock: 3,
  },
  {
    id: 5,
    name: "Tablet Samsung",
    description: "Tablet para trabajo y entretenimiento",
    price: 300000,
    image: "",
    stock: 12,
  },
  {
    id: 6,
    name: "Cámara NIKON",
    description: "Cámara profesional para fotografía",
    price: 800000,
    image: "",
    stock: 6,
  },
];
/*
export const Productos = () => {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Nuestros Productos</h2>
      <Row>
        {sampleProducts.map((producto) => (
          <Col key={producto.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <ProductoCard producto={producto} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};
*/
export const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const source = axios.CancelToken.source();
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE}`, {
          cancelToken: source.token,
        });
        setProductos(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(err);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
    return () => source.cancel();
  }, []);

  const items = productos.length > 0 ? productos : sampleProducts;

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <Spinner animation="border" role="status" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger">
          Error cargando productos desde la API. Se muestran datos locales.
        </Alert>
        <Row>
          {sampleProducts.map((producto) => (
            <Col
              key={producto.id}
              xs={12}
              sm={6}
              md={4}
              lg={3}
              className="mb-4"
            >
              <ProductoCard producto={producto} />
            </Col>
          ))}
        </Row>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Nuestros Productos</h2>
      <Row>
        {items.map((producto) => (
          <Col key={producto.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <ProductoCard producto={producto} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};
