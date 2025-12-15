import { Card, Button, Badge } from "react-bootstrap";
import { useCarritoContext } from "../context/CarritoContext";

export default function ProductCard({ producto }) {
  const { addToCart, isInCart } = useCarritoContext();

  const handleAddToCart = () => {
    addToCart(producto);
  };

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={producto.image}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6">{producto.name}</Card.Title>
        <Card.Text className="text-muted small flex-grow-1">
          {producto.description}
        </Card.Text>

        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="h5 mb-0 text-primary">${producto.price}</span>
            {producto.stock <= 10 && (
              <Badge bg="warning" text="dark">
                Quedan {producto.stock}
              </Badge>
            )}
          </div>

          <Button
            variant={isInCart(producto.id) ? "success" : "primary"}
            className="w-100"
            onClick={handleAddToCart}
            disabled={producto.stock === 0}
          >
            {isInCart(producto.id) ? "En carrito" : "Agregar al carrito"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
