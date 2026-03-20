import KanbanColumn from './KanbanColumn.jsx'
import NewTaskForm from './NewTaskForm.jsx'
import TaskCard from './TaskCard.jsx'

export default function KanbanBoard({ tasks, onAddTask, onStartTask, onCompleteTask }) {
  const byStatus = (s) => tasks.filter((t) => t.status === s)

  return (
    <div className="kanban-board">
      <NewTaskForm onCreate={onAddTask} />
      <div className="kanban-board__columns">
        <KanbanColumn title="Todo">
          {byStatus('todo').map((t) => (
            <TaskCard
              key={t.id}
              task={t}
              onStart={() => onStartTask(t.id)}
              onComplete={() => onCompleteTask(t.id)}
            />
          ))}
        </KanbanColumn>
        <KanbanColumn title="In Progress">
          {byStatus('in_progress').map((t) => (
            <TaskCard
              key={t.id}
              task={t}
              onStart={() => onStartTask(t.id)}
              onComplete={() => onCompleteTask(t.id)}
            />
          ))}
        </KanbanColumn>
        <KanbanColumn title="Done">
          {byStatus('done').map((t) => (
            <TaskCard
              key={t.id}
              task={t}
              onStart={() => onStartTask(t.id)}
              onComplete={() => onCompleteTask(t.id)}
            />
          ))}
        </KanbanColumn>
      </div>
    </div>
  )
}
