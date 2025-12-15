import { createContext, useContext } from "react";
import { useAuth } from "../hooks/useAuth";

const UserContext = createContext();

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("Error");
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const auth = useAuth();
  return <UserContext.Provider value={auth}>{children}</UserContext.Provider>;
};
