import React from 'react';
import { Book } from './types';

interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
  onToggleStatus: (book: Book) => void;
}

export const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggleStatus }) => {
  return (
    <div style={itemStyle}>
      <div>
        <h4 style={{ margin: '0 0 5px 0' }}>{book.title}</h4>
        <p style={{ margin: '0', fontSize: '14px' }}>Autor: {book.author}</p>
        <p style={{ margin: '0', fontSize: '14px', fontWeight: 'bold' }}>
          Status: {book.status}
        </p>
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={() => onToggleStatus(book)}>Status</button>
        <button 
          onClick={() => book._id && onDelete(book._id)} 
          style={{ backgroundColor: '#ff4d4f', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Remover
        </button>
      </div>
    </div>
  );
};

const itemStyle: React.CSSProperties = {
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '15px',
  margin: '10px 0',
  display: 'flex',
  justifyContent: 'space-between', // Aqui estava o erro (duplicado)
  alignItems: 'center',
  backgroundColor: '#fff'
};