export default function TaskList({ tasks, onEdit, onDelete, onStatusChange }) {
  if (!tasks.length) {
    return <div className="card empty">No tasks match the current filters.</div>;
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <article className="card task-card" key={task._id}>
          <div className="task-top">
            <h3>{task.title}</h3>
            <span className={`badge priority-${task.priority}`}>{task.priority}</span>
          </div>

          {task.description && <p className="desc">{task.description}</p>}

          <div className="meta">
            <span className={`badge status-${task.status}`}>{task.status}</span>
            {task.dueDate && (
              <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
            )}
          </div>

          <div className="task-actions">
            <select
              value={task.status}
              onChange={(e) => onStatusChange(task._id, e.target.value)}
              aria-label="Change task status"
            >
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>

            <button type="button" className="secondary" onClick={() => onEdit(task)}>
              Edit
            </button>
            <button type="button" className="danger" onClick={() => onDelete(task._id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}