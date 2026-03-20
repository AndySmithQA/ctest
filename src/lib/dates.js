/** @param {Date} d */
function toIsoDate(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function todayIso() {
  return toIsoDate(new Date())
}

/** @param {string} isoDate YYYY-MM-DD */
export function addCalendarDays(isoDate, deltaDays) {
  const [y, m, day] = isoDate.split('-').map(Number)
  const d = new Date(y, m - 1, day)
  d.setDate(d.getDate() + deltaDays)
  return toIsoDate(d)
}

/** Due = start + (daysToComplete − 1) calendar days (N=1 → same day as start). */
export function computeDueDate(startDateIso, daysToComplete) {
  return addCalendarDays(startDateIso, daysToComplete - 1)
}

/**
 * @param {'todo' | 'in_progress' | 'done'} status
 * @param {string} dueDateIso
 */
export function isActiveTaskOverdue(status, dueDateIso) {
  if (status === 'done') return false
  if (status !== 'todo' && status !== 'in_progress') return false
  return todayIso() > dueDateIso
}
