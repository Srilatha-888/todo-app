import React, { useState, useEffect } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './app/store';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import { addTodo, updateTodo, clearError, selectError, selectTodos } from './features/todos/todoSlice';
import "./App.css";

const TodoApp = () => {
  const [editingId, setEditingId] = useState(null);
  const dispatch = useDispatch();
  const error = useSelector(selectError);
  const todos = useSelector(selectTodos);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const handleSubmit = (text) => {
    if (editingId !== null) {
      dispatch(updateTodo(editingId, text));
      setEditingId(null);
    } else {
      dispatch(addTodo(text));
    }
  };

  const handleEdit = (todo) => {
    setEditingId(todo.id);
    const formElement = document.querySelector('.todo-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    dispatch(clearError());
  };

  return (
    <div className="app">
      <h1>Todo List</h1>
      <div className="form-container">
        <TodoForm 
          initialText={editingId ? 
            todos.find(t => t.id === editingId)?.text || '' 
            : ''}
          handleSubmit={handleSubmit}
          isEditing={editingId !== null}
          onCancel={handleCancelEdit}
          error={error}
        />
      </div>
      <TodoList onEdit={handleEdit} />
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <div className="app-container">
        <TodoApp />
      </div>
    </Provider>
  );
}

export default App;