export default function KanbanColumn({ title, children }) {
  return (
    <section className="kanban-column" aria-label={title}>
      <h2 className="kanban-column__title">{title}</h2>
      <div className="kanban-column__cards">{children}</div>
    </section>
  )
}
