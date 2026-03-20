import { todayIso } from './dates.js'

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} startDate
 * @property {number} daysToComplete
 * @property {'todo' | 'in_progress' | 'done'} status
 */

/**
 * @typedef {Object} Board
 * @property {1} version
 * @property {string} projectTitle
 * @property {string} projectGoalDate
 * @property {Task[]} tasks
 */

/** @returns {Board} */
export function createInitialBoard() {
  return {
    version: 1,
    projectTitle: 'My project',
    projectGoalDate: todayIso(),
    tasks: [],
  }
}

/** @param {Board} board */
export function setProjectTitle(board, title) {
  return { ...board, projectTitle: title }
}

/** @param {Board} board */
export function setProjectGoalDate(board, isoDate) {
  return { ...board, projectGoalDate: isoDate }
}

/**
 * @param {Board} board
 * @param {{ name: string, description: string, startDate: string, daysToComplete: number }} fields
 */
export function addTask(board, fields) {
  const task = {
    id: crypto.randomUUID(),
    name: fields.name.trim(),
    description: fields.description ?? '',
    startDate: fields.startDate,
    daysToComplete: fields.daysToComplete,
    status: 'todo',
  }
  return { ...board, tasks: [...board.tasks, task] }
}

/** @param {Board} board */
export function startTask(board, taskId) {
  return {
    ...board,
    tasks: board.tasks.map((t) =>
      t.id === taskId && t.status === 'todo' ? { ...t, status: 'in_progress' } : t,
    ),
  }
}

/** @param {Board} board */
export function completeTask(board, taskId) {
  return {
    ...board,
    tasks: board.tasks.map((t) =>
      t.id === taskId && t.status === 'in_progress' ? { ...t, status: 'done' } : t,
    ),
  }
}
