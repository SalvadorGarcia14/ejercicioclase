import { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

import "./AddBookForm.css";

function AddBookForm({ onAddBook }) {
    const [form, setForm] = useState({
        title: "",
        author: "",
        year: "",
        descripcion: "",
        image: "",
        price: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }


    const handleSubmit = (e) => {
        e.preventDefault();
        onAddBook(form);
        setForm({
            title: "",
            author: "",
            year: "",
            descripcion: "",
            image: "",
            price: "",
        });
    };

    return (
        <Card bg="dark" text="light" className="mb-4 add-book-form">
            <Card.Body>
                <Card.Title>Agregar nuevo libro</Card.Title>

                <Form onSubmit={handleSubmit}>
                    <Form.Control
                        className="mb-2"
                        name="title"
                        placeholder="Título"
                        value={form.title}
                        onChange={handleChange}
                        required
                    />

                    <Form.Control
                        className="mb-2"
                        name="author"
                        placeholder="Autor"
                        value={form.author}
                        onChange={handleChange}
                        required
                    />

                    <Form.Control
                        className="mb-2"
                        name="year"
                        type="number"
                        placeholder="Año"
                        value={form.year}
                        onChange={handleChange}
                        required
                    />

                    <Form.Control
                        className="mb-2"
                        name="descripcion"
                        as="textarea"
                        placeholder="Descripción"
                        value={form.descripcion}
                        onChange={handleChange}
                        required
                    />

                    <Form.Control
                        className="mb-3"
                        name="image"
                        placeholder="URL de imagen (opcional)"
                        value={form.image}
                        onChange={handleChange}
                    />

                    <Form.Control
                        className="mb-3"
                        name="price"
                        type="number"
                        step="0.01"
                        placeholder="Precio"
                        value={form.price}
                        onChange={handleChange}
                        required
                    />

                    <Button type="submit" variant="success">
                        Agregar libro
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    );
}

export default AddBookForm;