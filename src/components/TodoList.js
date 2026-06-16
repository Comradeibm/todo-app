import React, { useState } from 'react';
import TodoItem from './TodoItem';
import '../styles/TodoList.css';

function TodoList({ todos, onToggle, onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);

  const handleEditStart = (id) => {
    setEditingId(id);
  };

  const handleEditEnd = () => {
    setEditingId(null);
  };

  const handleUpdate = (id, updatedTodo) => {
    onUpdate(id, updatedTodo);
    setEditingId(null);
  };

  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <div className="empty-list">
          <p>No todos to display</p>
        </div>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            isEditing={editingId === todo.id}
            onToggle={() => onToggle(todo.id)}
            onDelete={() => onDelete(todo.id)}
            onEditStart={() => handleEditStart(todo.id)}
            onEditEnd={handleEditEnd}
            onUpdate={(updatedTodo) => handleUpdate(todo.id, updatedTodo)}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;
