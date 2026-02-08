import { useState } from 'react';
import "./BookList.css";

import BookCard from "../bookcard/BookCard";

function BookList({ books, onComprar }) {
  return (
    <section className="book-list">
      <div className="row">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onComprar={onComprar}
          />
        ))}
      </div>
    </section>
  );
}

export default BookList;