import React from "react";
import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

const TodoList = ({ onEdit }) => {
  const todos = useSelector((state) => state.todos.items);

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks yet. Add one above!</p>
      </div>
    );
  }

  return (
    <div className="todo-container">
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onEdit={onEdit} 
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
