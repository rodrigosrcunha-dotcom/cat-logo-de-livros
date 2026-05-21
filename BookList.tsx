// BookList.tsx
import React from 'react';
import { Book } from './types';
import { BookItem } from './BookItem';

interface BookListProps {
  books: Book[];
  onDeleteBook: (id: string) => Promise<void>;
  onToggleBookStatus: (book: Book) => Promise<void>;
}

export const BookList: React.FC<BookListProps> = ({ books, onDeleteBook, onToggleBookStatus }) => {
  if (books.length === 0) {
    return <p style={{ textAlign: 'center' }}>Nenhum livro cadastrado no catálogo.</p>;
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h3>Catálogo de Livros</h3>
      {books.map((book) => (
        <BookItem
          key={book._id}
          book={book}
          onDelete={onDeleteBook}
          onToggleStatus={onToggleBookStatus}
        />
      ))}
    </div>
  );
};