import { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "./BookCard.css";

function BookCard({ book, onComprar }) {
  const [expandido, setExpandido] = useState(false);

  return (
    <div className="col-12 col-sm-6 col-md-4 mb-4">
      <Card className="book-card h-100">
        <Card.Img variant="top" src={book.image} />
        <Card.Body>
          <Card.Title>{book.title}</Card.Title>

          <Card.Text>
            <strong>Autor:</strong> {book.author} <br />
            <strong>Año:</strong> {book.year} <br />
            <strong>Precio:</strong> ${Number(book.price).toFixed(2)}
            <br />
            <br />
            {expandido
              ? book.descripcion
              : book.descripcion.substring(0, 90) + "..." + console.log("Se mostró la descripción completa del libro: ${book.title})")}
          </Card.Text>

          <Button
            variant="link"
            onClick={() => setExpandido(!expandido)}
          >
            {expandido ? "Ver menos" : "Ver más"}
          </Button>

          <Button
            variant="outline-info"
            size="sm"
            className="mt-2"
            onClick={() => onComprar(book)}
          >
            Añadir al carrito
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default BookCard;