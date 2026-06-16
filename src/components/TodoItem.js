import React, { useState } from 'react';
import '../styles/TodoItem.css';

function TodoItem({ todo, isEditing, onToggle, onDelete, onEditStart, onEditEnd, onUpdate }) {
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate);

  const handleSaveEdit = () => {
    if (!editTitle.trim()) {
      alert('Please enter a title');
      return;
    }

    onUpdate({
      title: editTitle,
      description: editDescription,
      priority: editPriority,
      dueDate: editDueDate
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ff4757';
      case 'medium':
        return '#ffa502';
      case 'low':
        return '#2ed573';
      default:
        return '#95a5a6';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const isOverdue = () => {
    if (!todo.dueDate || todo.completed) return false;
    return new Date(todo.dueDate) < new Date();
  };

  if (isEditing) {
    return (
      <div className="todo-item editing">
        <div className="edit-form">
          <div className="edit-group">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Todo title"
            />
          </div>
          <div className="edit-group">
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Description"
              rows="2"
            />
          </div>
          <div className="edit-row">
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
            />
          </div>
          <div className="edit-actions">
            <button className="save-btn" onClick={handleSaveEdit}>
              Save
            </button>
            <button className="cancel-btn" onClick={onEditEnd}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue() ? 'overdue' : ''}`}>
      <div className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
          className="checkbox"
        />
      </div>

      <div className="todo-content">
        <div className="todo-title">{todo.title}</div>
        {todo.description && (
          <div className="todo-description">{todo.description}</div>
        )}
        <div className="todo-meta">
          {todo.priority && (
            <span
              className="todo-priority"
              style={{ backgroundColor: getPriorityColor(todo.priority) }}
            >
              {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
            </span>
          )}
          {todo.dueDate && (
            <span className={`todo-date ${isOverdue() ? 'overdue-date' : ''}`}>
              📅 {formatDate(todo.dueDate)}
            </span>
          )}
        </div>
      </div>

      <div className="todo-actions">
        <button
          className="edit-btn"
          onClick={onEditStart}
          title="Edit todo"
        >
          ✏️
        </button>
        <button
          className="delete-btn"
          onClick={onDelete}
          title="Delete todo"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
