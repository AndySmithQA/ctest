import { todayIso } from './dates.js'

export const STORAGE_KEY = 'ctest-kanban-v1'

/** @returns {boolean} */
function validTask(t) {
  return (
    t &&
    typeof t.id === 'string' &&
    typeof t.name === 'string' &&
    t.name.length > 0 &&
    typeof t.description === 'string' &&
    typeof t.startDate === 'string' &&
    Number.isInteger(t.daysToComplete) &&
    t.daysToComplete >= 1 &&
    (t.status === 'todo' || t.status === 'in_progress' || t.status === 'done')
  )
}

function normalize(raw) {
  const goal =
    typeof raw.projectGoalDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.projectGoalDate)
      ? raw.projectGoalDate
      : todayIso()
  const title =
    typeof raw.projectTitle === 'string' && raw.projectTitle.trim()
      ? raw.projectTitle.trim()
      : 'My project'
  const tasks = Array.isArray(raw.tasks)
    ? raw.tasks.filter(validTask).map((t) => ({
        id: t.id,
        name: t.name,
        description: t.description,
        startDate: t.startDate,
        daysToComplete: t.daysToComplete,
        status: t.status,
      }))
    : []
  return {
    version: 1,
    projectTitle: title,
    projectGoalDate: goal,
    tasks,
  }
}

/** @returns {import('./boardState.js').Board | null} */
export function loadBoard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || data.version !== 1) return null
    return normalize(data)
  } catch {
    return null
  }
}

/** @param {import('./boardState.js').Board} board */
export function saveBoard(board) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board))
  } catch {
    /* degraded mode: in-session only */
  }
}
