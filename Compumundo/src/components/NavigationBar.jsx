import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import { useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import "./NavigationBarStyle.css";
import cartIcon from "../icons/cart.svg";
import { Button, ListGroup } from "react-bootstrap";
import Offcanvas from "react-bootstrap/Offcanvas";
import { useCarritoContext } from "../context/CarritoContext";
import { useUserContext } from "../context/UserContext";

export const NavigationBar = () => {
  const [show, setShow] = useState(false);
  const {
    carrito,
    getCartItemsCount,
    getCartTotal,
    removeFromCart,
    updateQuantity,
  } = useCarritoContext();
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const { user } = useUserContext();
  return (
    <Navbar expand="lg" className="navbar-fixed-custom fixed-top">
      <Container className="container">
        <Navbar.Brand href="#home">Compumundo Hiper Mega Red</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="/">Inicio</Nav.Link>
            <Nav.Link href="/productos">Productos</Nav.Link>
            <Nav.Link href="/contacto">Contacto</Nav.Link>
          </Nav>
        </Navbar.Collapse>
        <Nav>
          <Button
            variant="primary"
            onClick={handleShow}
            style={{ backgroundColor: "white", borderColor: "black" }}
          >
            <img src={cartIcon} alt="carrito"></img>
          </Button>
          <Offcanvas show={show} onHide={handleClose} placement="end">
            <Offcanvas.Header closeButton>
              <Offcanvas.Title>Tu Carrito</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              {carrito.length === 0 ? (
                <div className="text-center text-muted">
                  <p>Tu carrito está vacío</p>
                  <Button variant="primary" onClick={handleClose}>
                    Seguir comprando
                  </Button>
                </div>
              ) : (
                <>
                  <ListGroup variant="flush">
                    {carrito.map((item) => (
                      <ListGroup.Item key={item.id} className="px-0">
                        <div className="d-flex align-items-center">
                          <img
                            src={item.image}
                            alt={item.name}
                            width="60"
                            height="60"
                            className="rounded me-3"
                            style={{ objectFit: "cover" }}
                          />

                          <div className="flex-grow-1">
                            <h6 className="mb-1">{item.name}</h6>
                            <p className="mb-1 text-primary">
                              ${item.price} x {item.quantity}
                            </p>

                            <div className="d-flex align-items-center">
                              <Button
                                variant="outline-secondary"
                                size="sm"
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                              >
                                -
                              </Button>

                              <span className="mx-2">{item.quantity}</span>

                              <Button
                                variant="outline-secondary"
                                size="sm"
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                disabled={item.quantity >= item.stock}
                              >
                                +
                              </Button>

                              <Button
                                variant="outline-danger"
                                size="sm"
                                className="ms-2"
                                onClick={() => removeFromCart(item.id)}
                              >
                                🗑️
                              </Button>
                            </div>
                          </div>
                        </div>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                  <div className="border-top pt-3 mt-3">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <strong>Total:</strong>
                      <strong className="h5 text-primary">
                        ${getCartTotal().toFixed(2)}
                      </strong>
                    </div>

                    <div className="d-grid gap-2">
                      <Button variant="primary" size="lg">
                        Proceder al Pago
                      </Button>
                      <Button variant="outline-secondary" onClick={handleClose}>
                        Seguir Comprando
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </Offcanvas.Body>
          </Offcanvas>
        </Nav>
        {user === null ? (
          <Nav>
            <a className="nav-link" href="/login">
              Iniciar Sesión
            </a>
          </Nav>
        ) : (
          <a className="nav-link" href="/perfil">
            Perfil
          </a>
        )}
      </Container>
    </Navbar>
  );
};
