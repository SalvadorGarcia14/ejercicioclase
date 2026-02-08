import { useState } from 'react'
import { useEffect } from 'react';

import {
  Header,
  NavBar,
  BookList,
  AddBookForm,
  Carrito,
  Footer,
} from "./components/index.js";


import './App.css'

function App() {
  const [mostrarForm, setMostrarForm] = useState(false);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  const [metodoPago, setMetodoPago] = useState("tarjeta");

  const [carrito, setCarrito] = useState(() => {
    const stored = localStorage.getItem("carrito");
    return stored ? JSON.parse(stored) : [];
  });

  const [books, setBooks] = useState(() => {
    const storedBooks = localStorage.getItem("books");
    return storedBooks
      ? JSON.parse(storedBooks)
      : [
        {
          id: 1,
          title: "La primera Guerra - Orcos vs Humanos",
          author: "Crónicas de Azeroth",
          year: 2003,
          descripcion:
            "La Primera Guerra en el universo de Warcraft (Warcraft: Orcs & Humans) es el conflicto inicial entre la Horda orca invasora y el reino humano de Azeroth, desencadenado por la apertura del Portal Oscuro por Medivh y Gul'dan. La guerra termina con la brutal destrucción de Ventormenta, el asesinato del rey Llane y la victoria de la Horda. ",
          image: "/public/img/OrcosvsHumanos/OrcosvsHumanos.jpg",
          price: 34.99,
        },
        {
          id: 2,
          title: "La caída de SilverMoon",
          author: "Crónicas de Azeroth",
          year: 2020,
          descripcion:
            "La Caída de Lunargenta (Silvermoon) es la quinta misión de la campaña de los No Muertos en Warcraft III: Reign of Chaos. Narra la invasión de la capital de los Altos Elfos por Arthas Menethil, quien, superando a las fuerzas de Sylvanas Brisaveloz, destruye la ciudad, corrompe el Pozo del Sol y aniquila a la mayoría de la población elfa.",
          image: "/public/img/CaidaSilverMoon/SylverMoon.png",
          price: 29.99,
        },
        {
          id: 3,
          title: "Sylvanas Windrunner - Reinado Oscuro",
          author: "Sylvanas Windrunner",
          year: 2024,
          descripcion:
            "Sylvanas Brisaveloz, la 'Dama Oscura' y Reina Banshee, es la líder no muerta de los Renegados en World of Warcraft. Antaño General Forestal de Quel'Thalas, fue asesinada y convertida en alma en pena por Arthas. Es una estratega despiadada y arquera magistral, motivada por la supervivencia de su pueblo y la venganza, a menudo sacrificando todo por sus objetivos. ",
          image: "/public/img/Sylvanas/Sylvanas.jpg",
          price: 24.99,
        },
        {
          id: 4,
          title: "Rey Exánime - La historia de Arthas",
          author: "Unknown",
          year: 2024,
          descripcion:
            "Arthas Menethil, príncipe de Lordaeron y paladín de la Mano de Plata, se convirtió en el temido Rey Exánime tras sucumbir a la corrupción en su afán por salvar a su pueblo. Influenciado por la espada maldita Agonía de Escarcha, traicionó a su reino, mató a su padre y fusionó su alma con el espíritu del orco Ner'zhul para gobernar la Plaga no-muerta. ",
          image: "/public/img/ReyExamine/ReyExamine.jpg",
          price: 19.99,
        },
      ];
  });

  const agregarLibro = (nuevoLibro) => {
    const nextId =
      books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;

    setBooks([
      ...books,
      {
        ...nuevoLibro,
        id: nextId,
        year: Number(nuevoLibro.year),
        price: Number(nuevoLibro.price),
      },
    ]);

    setMostrarForm(false);
  };

  const agregarAlCarrito = (libro) => {
    setCarrito((prev) => {
      const existe = prev.find((i) => i.id === libro.id);

      if (existe) {
        return prev.map((i) =>
          i.id === libro.id
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        );
      }

      return [...prev, { ...libro, cantidad: 1 }];
    });

    setMostrarCarrito(true);
  };

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  return (
    <div className="d-flex flex-column min-vh-100 app-shell">
      <Header />

      <NavBar
        onAgregarLibro={() => setMostrarForm(!mostrarForm)}
        onAbrirCarrito={() => setMostrarCarrito(true)}
        cantidadCarrito={carrito.reduce((acc, i) => acc + i.cantidad, 0)}
      />

      <main className="container magic-reveal">
        {mostrarForm && <AddBookForm onAddBook={agregarLibro} />}

        <h2>Libros de World of Warcraft</h2>
        <hr />

        <BookList books={books} onComprar={agregarAlCarrito} />
      </main>

      <Footer />

      <Carrito
        abierto={mostrarCarrito}
        onCerrar={() => setMostrarCarrito(false)}
        items={carrito}
        setItems={setCarrito}
        metodoPago={metodoPago}
        setMetodoPago={setMetodoPago}
      />
    </div>
  );
}

export default App;
