export default function TaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  const priorityClass = `priority-${task.priority.toLowerCase()}`;
  const isCompleted = task.status === 'Completed';

  return (
    <div className={`task-card ${isCompleted ? 'task-completed' : ''}`}>
      <div className="task-card-header">
        <h4>{task.title}</h4>
        <span className={`badge ${priorityClass}`}>{task.priority}</span>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta">
        <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
        <span className={`status-tag ${isCompleted ? 'status-completed' : 'status-pending'}`}>
          {task.status}
        </span>
      </div>

      <div className="task-actions">
        <button className="btn btn-small" onClick={() => onToggleStatus(task)}>
          {isCompleted ? 'Mark Pending' : 'Mark Completed'}
        </button>
        <button className="btn btn-small btn-outline" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-small btn-danger" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
