import { useState } from 'react'
import { todayIso } from '../lib/dates.js'

export default function NewTaskForm({ onCreate }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [startDate, setStartDate] = useState(() => todayIso())
  const [daysRaw, setDaysRaw] = useState('3')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Name is required.')
      return
    }
    const daysToComplete = Number.parseInt(daysRaw, 10)
    if (!Number.isInteger(daysToComplete) || daysToComplete < 1) {
      setError('Days to complete must be a whole number at least 1.')
      return
    }
    if (!startDate) {
      setError('Start date is required.')
      return
    }
    setError('')
    onCreate({
      name: name.trim(),
      description,
      startDate,
      daysToComplete,
    })
    setName('')
    setDescription('')
    setStartDate(todayIso())
    setDaysRaw('3')
  }

  return (
    <form className="new-task-form" onSubmit={handleSubmit}>
      <fieldset className="new-task-form__fieldset">
        <legend className="new-task-form__legend">New task</legend>
        {error ? (
          <p className="new-task-form__error" role="alert">
            {error}
          </p>
        ) : null}
        <div className="new-task-form__row">
          <label htmlFor="task-name">Name</label>
          <input
            id="task-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="off"
          />
        </div>
        <div className="new-task-form__row">
          <label htmlFor="task-desc">Description</label>
          <textarea id="task-desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
        </div>
        <div className="new-task-form__row new-task-form__row--split">
          <div>
            <label htmlFor="task-start">Start date</label>
            <input
              id="task-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="task-days">Days to complete</label>
            <input
              id="task-days"
              type="number"
              min={1}
              step={1}
              value={daysRaw}
              onChange={(e) => setDaysRaw(e.target.value)}
            />
          </div>
        </div>
        <button type="submit" className="new-task-form__submit">
          Add to Todo
        </button>
      </fieldset>
    </form>
  )
}
