  import React from 'react';

  interface FilterBarProps {
    onChange: (value: string) => void;
  }

  const FilterBar: React.FC<FilterBarProps> = ({ onChange }) => {
  return (
    <div style={{ marginBottom: '16px' }}>
      <select 
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '8px',
          color: '#000000',
          borderRadius: '8px',
          border: '1px solid #d9d9d9',
          backgroundColor: '#fafafa',
          cursor: 'pointer'
        }}
      >
        <option value="all">Wszystkie zadania</option>
        <option value="active">W trakcie</option>
        <option value="completed">Zakończone</option>
      </select>
    </div>
  );
};

  export default FilterBar;