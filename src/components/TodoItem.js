import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteTodo, toggleTodo } from '../features/todos/todoSlice';

const TodoItem = ({ todo, onEdit }) => {
  const dispatch = useDispatch();

  const handleDelete = (e) => {
    e.stopPropagation();
    dispatch(deleteTodo(todo.id));
  };

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(todo);
  };

  return (
    <li 
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      aria-label={`Task: ${todo.text} - ${todo.completed ? 'Completed' : 'Not completed'}`}
    >
      <div className="todo-content" onClick={handleToggle}>
        <span className="todo-text">{todo.text}</span>
      </div>
      <div className="todo-actions">
        <button 
          className="btn-edit"
          onClick={handleEdit}
          aria-label={`Edit task "${todo.text}"`}
          disabled={todo.completed}
        >
          Edit
        </button>
        <button 
          className="btn-delete"
          onClick={handleDelete}
          aria-label={`Delete task "${todo.text}"`}
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
