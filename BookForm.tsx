// BookForm.tsx
import React, { useState } from 'react';
import { Book } from './types';

interface BookFormProps {
  onAddBook: (book: Omit<Book, '_id'>) => Promise<void>;
}

export const BookForm: React.FC<BookFormProps> = ({ onAddBook }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState<'Lido' | 'Não lido'>('Não lido');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    setLoading(true);
    try {
      await onAddBook({ title, author, status });
      setTitle('');
      setAuthor('');
      setStatus('Não lido');
    } catch (error) {
      console.error("Erro ao adicionar livro:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h3>Adicionar Novo Livro</h3>
      <input
        type="text"
        placeholder="Título do Livro"
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
        required
      />
      <select 
        value={status} 
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setStatus(e.target.value as 'Lido' | 'Não lido')}
      >
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>
      <button type="submit" disabled={loading}>
        {loading ? 'Adicionando...' : 'Adicionar Livro'}
      </button>
    </form>
  );
};

const formStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  maxWidth: '400px',
  margin: '20px auto',
  padding: '20px',
  border: '1px solid #ccc',
  borderRadius: '8px'
};