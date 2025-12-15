import { createContext, useContext } from "react";
import { useProducto } from "../hooks/useProducto";

const ProductoContext = createContext();

export const useProductoContext = () => {
  const context = useContext(ProductoContext);
  if (!context) {
    throw new Error("Error");
  }
  return context;
};

export const ProductoProvider = ({ children }) => {
  const producto = useProducto();
  return (
    <ProductoContext.Provider value={producto}>
      {children}
    </ProductoContext.Provider>
  );
};
