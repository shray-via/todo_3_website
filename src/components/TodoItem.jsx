import React from 'react';

function TodoItem({ todo, onToggle }) {
  return (
    <div className={`list-group-item todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="form-check">
        <input
          className="form-check-input todo-checkbox"
          type="checkbox"
          id={`todo-${todo.id}`}
          checked={todo.completed}
          onChange={(e) => onToggle(todo.id, e.target.checked)}
        />
        <label className="form-check-label todo-label" htmlFor={`todo-${todo.id}`}>
          {todo.text}
        </label>
      </div>
    </div>
  );
}

export default TodoItem;