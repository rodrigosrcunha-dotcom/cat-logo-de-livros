import React, { useState, useEffect } from 'react';
import { Book } from './types';
import { BookForm } from './BookForm';
import { BookList } from './BookList';

// SUBSTITUA o ID abaixo pelo que aparece no seu crudcrud.com
const API_URL = 'https://crudcrud.com/api/SEU_ID_AQUI/books';

export const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // GET - Listar
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Erro ao buscar');
      const data: Book[] = await response.json();
      setBooks(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // POST - Adicionar
  const handleAddBook = async (newBook: Omit<Book, '_id'>) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBook),
      });
      if (!response.ok) throw new Error('Erro ao salvar');
      const savedBook: Book = await response.json();
      setBooks((prevBooks: Book[]) => [...prevBooks, savedBook]);
    } catch (error) {
      console.error(error);
    }
  };

  // DELETE - Remover
  const handleDeleteBook = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Erro ao deletar');
      setBooks((prevBooks: Book[]) => prevBooks.filter((b: Book) => b._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  // PUT - Atualizar Status
  const handleToggleBookStatus = async (book: Book) => {
    if (!book._id) return;

    const { _id, ...cleanData } = book;
    const updatedData = {
      ...cleanData,
      status: (book.status === 'Lido' ? 'Não lido' : 'Lido') as 'Lido' | 'Não lido'
    };

    try {
      const response = await fetch(`${API_URL}/${book._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });
      if (!response.ok) throw new Error('Erro ao atualizar');

      setBooks((prevBooks: Book[]) =>
        prevBooks.map((b: Book) => (b._id === book._id ? { ...b, status: updatedData.status } : b))
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center' }}>Catálogo de Livros</h1>
      <BookForm onAddBook={handleAddBook} />
      {loading ? (
        <p style={{ textAlign: 'center' }}>Carregando...</p>
      ) : (
        <BookList
          books={books}
          onDeleteBook={handleDeleteBook}
          onToggleBookStatus={handleToggleBookStatus}
        />
      )}
    </div>
  );
};

export default App;