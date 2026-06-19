import React from 'react';
import { Todo } from '../types/todo.types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      backgroundColor: todo.completed ? '#f8f9fa' : '#ffffff',
      border: '1px solid #e9ecef',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      transition: 'all 0.2s ease'
    }}>
      <input
                aria-label="checkbox"
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        style={{ cursor: 'pointer', width: '18px', height: '18px' }}
      />
      <span style={{ 
        flex: 1,
        textDecoration: todo.completed ? 'line-through' : 'none',
        color: todo.completed ? '#adb5bd' : '#212529',
        fontSize: '16px'
      }}>
        {todo.title}
      </span>
      <button 
        onClick={() => onDelete(todo.id)}
        style={{
          padding: '6px 10px',
          backgroundColor: '#ff4d4f',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '12px',
          transition: 'background 0.2s'
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ff7875')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#ff4d4f')}
      >
        Usuń
      </button>
    </div>
  );
};

export default TodoItem;
