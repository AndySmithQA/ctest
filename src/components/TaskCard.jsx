import { computeDueDate, isActiveTaskOverdue } from '../lib/dates.js'

export default function TaskCard({ task, onStart, onComplete }) {
  const due = computeDueDate(task.startDate, task.daysToComplete)
  const overdue = isActiveTaskOverdue(task.status, due)

  let modifier = 'task-card--ok'
  if (task.status === 'done') modifier = 'task-card--done'
  else if (overdue) modifier = 'task-card--overdue'

  return (
    <article className={`task-card ${modifier}`}>
      <h3 className="task-card__name">{task.name}</h3>
      {task.description ? <p className="task-card__desc">{task.description}</p> : null}
      <dl className="task-card__meta">
        <div>
          <dt>Start</dt>
          <dd>{task.startDate}</dd>
        </div>
        <div>
          <dt>Days</dt>
          <dd>{task.daysToComplete}</dd>
        </div>
        <div>
          <dt>Due</dt>
          <dd>{due}</dd>
        </div>
      </dl>
      <div className="task-card__actions">
        {task.status === 'todo' ? (
          <button type="button" onClick={onStart}>
            Start
          </button>
        ) : null}
        {task.status === 'in_progress' ? (
          <button type="button" onClick={onComplete}>
            Completed
          </button>
        ) : null}
      </div>
    </article>
  )
}
