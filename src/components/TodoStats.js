import React from 'react';
import '../styles/TodoStats.css';

function TodoStats({ stats }) {
  const completionPercentage = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  return (
    <div className="todo-stats">
      <div className="stat-card">
        <div className="stat-number">{stats.total}</div>
        <div className="stat-label">Total</div>
      </div>

      <div className="stat-card">
        <div className="stat-number" style={{ color: '#2ed573' }}>
          {stats.completed}
        </div>
        <div className="stat-label">Completed</div>
      </div>

      <div className="stat-card">
        <div className="stat-number" style={{ color: '#ffa502' }}>
          {stats.pending}
        </div>
        <div className="stat-label">Pending</div>
      </div>

      <div className="stat-card progress-card">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
        <div className="stat-label">{completionPercentage}% Complete</div>
      </div>
    </div>
  );
}

export default TodoStats;
