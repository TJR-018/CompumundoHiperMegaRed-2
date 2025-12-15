import { createContext, useContext } from "react";
import { useCarrito } from "../hooks/useCarrito";

const CarritoContext = createContext();

export const useCarritoContext = () => {
  const context = useContext(CarritoContext);
  if (!context) {
    throw new Error("Error");
  }
  return context;
};

export const CarritoProvider = ({ children }) => {
  const carrito = useCarrito();
  return (
    <CarritoContext.Provider value={carrito}>
      {children}
    </CarritoContext.Provider>
  );
};
