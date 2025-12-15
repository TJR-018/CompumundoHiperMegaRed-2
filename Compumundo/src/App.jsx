import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { NavigationBar } from "./components/NavigationBar.jsx";
import { Home } from "./components/Home.jsx";
import { Productos } from "./components/Productos.jsx";
import { CarritoProvider } from "./context/CarritoContext.jsx";
import Login from "./components/Login.jsx";
import Perfil from "./components/Perfil.jsx";
import { UserProvider } from "./context/UserContext.jsx";
import AdminPanel from "./components/AdminPanel.jsx";
import { ProductoProvider } from "./context/ProductoContext.jsx";

function App() {
  return (
    <CarritoProvider>
      <UserProvider>
        <ProductoProvider>
          <Router>
            <NavigationBar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/productos" element={<Productos />} />
              {/* <Route path="/contact" element={<Contact />} /> */}
              {/* <Route path="/checkout" element={<Checkout />} /> */}
              <Route path="/perfil" element={<Perfil />} />
              <Route path="/adminPanel" element={<AdminPanel />} />
              {/*<Route path="/dashboard" element={<UserDashboard />} /> */}
            </Routes>
          </Router>
        </ProductoProvider>
      </UserProvider>
    </CarritoProvider>
  );
}

export default App;
