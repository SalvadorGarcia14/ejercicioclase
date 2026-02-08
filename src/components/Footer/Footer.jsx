import "./Footer.css";

function Footer() {
  return (
    <footer className="bg-dark text-light mt-auto">
      <div className="container py-3 text-center">
        <small>
          © {new Date().getFullYear()} Biblioteca de Azeroth — Todos los derechos reservados
        </small>
      </div>
    </footer>
  );
}

export default Footer;