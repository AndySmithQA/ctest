import { useEffect, useState } from 'react'
import './App.css'
import BoardHeader from './components/BoardHeader.jsx'
import KanbanBoard from './components/KanbanBoard.jsx'
import {
  addTask,
  completeTask,
  createInitialBoard,
  setProjectGoalDate,
  setProjectTitle,
  startTask,
} from './lib/boardState.js'
import { loadBoard, saveBoard } from './lib/storage.js'

export default function App() {
  const [board, setBoard] = useState(() => loadBoard() ?? createInitialBoard())

  useEffect(() => {
    saveBoard(board)
  }, [board])

  return (
    <div className="app">
      <BoardHeader
        title={board.projectTitle}
        goalDate={board.projectGoalDate}
        onTitleChange={(v) => setBoard((b) => setProjectTitle(b, v))}
        onGoalDateChange={(v) => setBoard((b) => setProjectGoalDate(b, v))}
      />
      <KanbanBoard
        tasks={board.tasks}
        onAddTask={(payload) => setBoard((b) => addTask(b, payload))}
        onStartTask={(id) => setBoard((b) => startTask(b, id))}
        onCompleteTask={(id) => setBoard((b) => completeTask(b, id))}
      />
    </div>
  )
}
