// App.tsx
import { useState, useMemo, useReducer, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import DashboardLayout from './components/dashboard/DashboardLayout';
import { todoReducer } from './reducers/todoReducer';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Todo, FilterType } from './types/todo.types';
import MultiStepForm from './components/MultiStepForm';

const DEFAULT_TODOS: Todo[] = [
  { id: '1', title: 'Nauczyć się Reacta', completed: false, createdAt: new Date() },
  { id: '2', title: 'Zrobić projekt UX', completed: true, createdAt: new Date() }
];

function App() {
  const [savedTodos, setSavedTodos] = useLocalStorage<Todo[]>('todo-app-data', DEFAULT_TODOS);
  const [todos, dispatch] = useReducer(todoReducer, savedTodos);
  const [filter, setFilter] = useState<FilterType>('all');
  const [isRegOpen, setIsRegOpen] = useState(false);

  useEffect(() => {
    setSavedTodos(todos);
  }, [todos, setSavedTodos]);

  // Handlery logiki
  const handleAdd = (title: string) => dispatch({ type: 'ADD', payload: title });
  const handleToggle = (id: string) => dispatch({ type: 'TOGGLE', payload: id });
  const handleDelete = (id: string) => dispatch({ type: 'DELETE', payload: id });
  const handleEdit = (id: string, newTitle: string) => dispatch({ type: 'EDIT', payload: { id, title: newTitle } });

  // Filtrowanie zadań do listy
  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });
  }, [todos, filter]);

  return (
    <DashboardLayout 
      todos={todos} 
      onProfileClick={() => setIsRegOpen(true)} // Podpinamy pod ikonkę
    >
      {/* Kontener ograniczający szerokość samej listy dla lepszego UX na dużych ekranach */}
      <Box sx={{ maxWidth: '800px', margin: '0 auto' }}>
        
        <FilterBar onChange={(val) => setFilter(val as FilterType)} />
        
        <Box sx={{ my: 3 }}>
          <AddTodoForm onAdd={handleAdd} />
        </Box>
        
        <TodoList
          todos={filteredTodos}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />

        {todos.length === 0 && (
          <Typography 
            variant="body1" 
            sx={{ textAlign: 'center', color: 'text.secondary', mt: 4 }}
          >
            Brak zadań. Dodaj coś nowego!
          </Typography>
        )}
      </Box>

      <MultiStepForm
      open={isRegOpen} 
        onClose={() => setIsRegOpen(false)} 
      />
    </DashboardLayout>
  );
}

export default App;