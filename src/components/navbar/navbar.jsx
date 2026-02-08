import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./navbar.css";

function NavBar({ onAgregarLibro, onAbrirCarrito }) {
  return (
    <Navbar variant="dark">
      <Navbar.Brand className="ms-3">Biblioteca</Navbar.Brand>

      <Nav className="ms-auto me-3">
        <Nav.Link>Home</Nav.Link>
        <Nav.Link onClick={onAgregarLibro}>Agregar libro</Nav.Link>
        <Nav.Link onClick={onAbrirCarrito}>🛒 Carrito</Nav.Link>
      </Nav>
    </Navbar>
  );
}

export default NavBar;