export default function BoardHeader({ title, goalDate, onTitleChange, onGoalDateChange }) {
  return (
    <header className="board-header">
      <div className="board-header__field">
        <label htmlFor="project-title">Project title</label>
        <input
          id="project-title"
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          autoComplete="off"
        />
      </div>
      <div className="board-header__field">
        <label htmlFor="project-goal">End goal date</label>
        <input
          id="project-goal"
          type="date"
          value={goalDate}
          onChange={(e) => onGoalDateChange(e.target.value)}
        />
      </div>
    </header>
  )
}
