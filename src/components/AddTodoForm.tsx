import React, { useState } from 'react';

interface AddTodoFormProps {
  onAdd: (text: string) => void;
}

const AddTodoForm: React.FC<AddTodoFormProps> = ({ onAdd }) => {
  const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };
  
  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
      <input 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Co masz do zrobienia?" 
        style={{
          flex: 1,
          padding: '12px',
          borderRadius: '8px',
          border: '2px solid #e9ecef',
          outline: 'none',
          fontSize: '16px',
          transition: 'border-color 0.2s'
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = '#40a9ff')}
        onBlur={(e) => (e.currentTarget.style.borderColor = '#e9ecef')}
      />
      <button type="submit" style={{
        padding: '0 20px',
        backgroundColor: '#1890ff',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontWeight: 'bold',
        cursor: 'pointer'
      }}>
        Dodaj
      </button>
    </form>
  );
};

export default AddTodoForm;